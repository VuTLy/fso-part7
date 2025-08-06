// components/BlogDetails.jsx
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateBlog, deleteBlog } from '../reducers/blogReducer'
import { showNotification } from '../reducers/notificationReducer'
import { Comments } from './Comments'

const BlogDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const blog = useSelector(state => state.blogs.find(b => b.id === id))
  const user = useSelector(state => state.user)

  if (!blog) {
    return <div>Blog not found</div>
  }

  const handleLike = () => {
    dispatch(updateBlog(blog.id, { ...blog, likes: blog.likes + 1 }))
  }

  const handleDelete = () => {
    if (window.confirm(`Delete ${blog.title} by ${blog.author}?`)) {
      dispatch(deleteBlog(blog.id))
      dispatch(showNotification(`Deleted "${blog.title}"`))
      navigate('/')
    }
  }

  const canDelete = user && blog.user && user.username === blog.user.username

  return (
    <div>
      <h2>{blog.title} by {blog.author}</h2>
      <a href={blog.url}>{blog.url}</a>
      <p>{blog.likes} likes <button onClick={handleLike}>like</button></p>
      <p>Added by: {blog.user?.name}</p>
      {canDelete && <button onClick={handleDelete}>remove</button>}

      <Comments blog={blog} />
    </div>
  )
}

export default BlogDetails
