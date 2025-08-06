import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addCommentToBlog } from '../reducers/blogReducer'
import { showNotification } from '../reducers/notificationReducer'

export const Comments = ({ blog }) => {
  const dispatch = useDispatch()
  const [comment, setComment] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!comment.trim()) return

    const updatedComments = blog.comments ? [...blog.comments, comment.trim()] : [comment.trim()]
    const updatedBlog = { ...blog, comments: updatedComments }

    try {
      await dispatch(addCommentToBlog(blog.id, comment.trim()))
      dispatch(showNotification('Comment added', 'success'))
      setComment('')
    } catch {
      dispatch(showNotification('Failed to add comment', 'error'))
    }
  }

  return (
    <div>
      <h3>Comments</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={comment}
          onChange={({ target }) => setComment(target.value)}
          placeholder="Add a comment"
          required
        />
        <button type="submit">add comment</button>
        <ul>
        {blog.comments.length > 0
          ? blog.comments.map((c, i) => <li key={i}>{c}</li>)
          : <li>No comments yet</li>}
      </ul>
      </form>
    </div>
  )
}
