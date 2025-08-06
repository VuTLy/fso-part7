import { useState } from 'react'

const Comments = ({ comments = [], addComment }) => {
  const [comment, setComment] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (comment.trim() === '') return
    addComment(comment.trim())
    setComment('')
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
        <button type="submit">Add Comment</button>
      </form>
      <ul>
        {comments.length > 0
          ? comments.map((c, i) => <li key={i}>{c}</li>)
          : <li>No comments yet</li>}
      </ul>
    </div>
  )
}

export default Comments
