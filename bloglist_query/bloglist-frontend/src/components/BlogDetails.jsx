import { useParams, useNavigate } from 'react-router-dom'
import { useBlogs } from '../hooks/useBlogs'
import Comments from './Comments'

const BlogDetails = ({ user }) => {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    blogsQuery,
    updateBlog,
    deleteBlog,
    addComment
  } = useBlogs()

  if (blogsQuery.isLoading) return <div>Loading blog...</div>
  if (blogsQuery.isError) return <div>Failed to load blog</div>

  // Find the blog from cached blogs
  const blog = blogsQuery.data.find(b => b.id === id)

  if (!blog) return <div>Blog not found</div>

  const handleLike = () => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user.id || blog.user
    }
    updateBlog({ id: blog.id, updatedBlog })
  }

  const showDelete = user && blog.user && (user.username === blog.user.username)

  const handleDelete = () => {
    deleteBlog(blog.id)
    navigate('/')
  }

  
  // Pass only the comment text string to addComment mutation
  const handleAddComment = (commentText) => {
    addComment({ id, comment: commentText })
  }

  return (
    <div>
      <h2>{blog.title} by {blog.author}</h2>
      <a href={blog.url}>{blog.url}</a>
      <p>{blog.likes} likes <button onClick={handleLike}>like</button></p>
      <p>Added by: {blog.user?.name}</p>
      {showDelete && <button onClick={handleDelete}>remove</button>}

      <Comments comments={blog.comments || []} addComment={handleAddComment} />
    </div>
  )
}

export default BlogDetails