const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const { userExtractor } = require('../utils/middleware')

// ✅ Helper to consistently populate user fields
const populateBlog = (query) => {
  return query.populate('user', { username: 1, name: 1 })
}

// 📌 GET all blogs
blogsRouter.get('/', async (request, response, next) => {
  try {
    const blogs = await populateBlog(Blog.find({}))
    response.json(blogs)
  } catch (error) {
    next(error)
  }
})

// 📌 POST new blog
blogsRouter.post('/', userExtractor, async (request, response, next) => {
  const { title, author, url, likes } = request.body
  const user = request.user

  if (!user) {
    return response.status(401).json({ error: 'user not found or token missing' })
  }

  try {
    const blog = new Blog({
      title,
      author,
      url,
      likes: likes || 0,
      user: user._id,
    })

    const savedBlog = await blog.save()

    // Update user's blogs array
    user.blogs = user.blogs.concat(savedBlog._id)
    await user.save()

    // Populate before sending response
    const populatedBlog = await populateBlog(Blog.findById(savedBlog._id))
    response.status(201).json(populatedBlog)
  } catch (error) {
    next(error)
  }
})

// 📌 DELETE blog
blogsRouter.delete('/:id', userExtractor, async (request, response, next) => {
  const user = request.user

  if (!user) {
    return response.status(401).json({ error: 'user not found or token missing' })
  }

  try {
    const blog = await Blog.findById(request.params.id)
    if (!blog) {
      return response.status(404).json({ error: 'Blog not found' })
    }

    if (blog.user.toString() !== user._id.toString()) {
      return response.status(403).json({ error: 'only the creator can delete a blog' })
    }

    await blog.deleteOne()
    response.status(204).end()
  } catch (error) {
    next(error)
  }
})

// 📌 PUT update blog
blogsRouter.put('/:id', async (request, response, next) => {
  try {
    const updatedBlog = await populateBlog(
      Blog.findByIdAndUpdate(request.params.id, request.body, {
        new: true,
        runValidators: true,
        context: 'query',
      })
    )

    if (updatedBlog) {
      response.json(updatedBlog)
    } else {
      response.status(404).end()
    }
  } catch (error) {
    next(error)
  }
})

// 📌 POST comment
blogsRouter.post('/:id/comments', async (request, response, next) => {
  const { comment } = request.body
  if (!comment?.trim()) {
    return response.status(400).json({ error: 'Comment cannot be empty' })
  }

  try {
    const blog = await Blog.findById(request.params.id)
    if (!blog) {
      return response.status(404).json({ error: 'Blog not found' })
    }

    blog.comments = blog.comments.concat(comment.trim())
    await blog.save()

    const populatedBlog = await populateBlog(Blog.findById(blog._id))
    response.status(201).json(populatedBlog)
  } catch (error) {
    next(error)
  }
})

module.exports = blogsRouter
