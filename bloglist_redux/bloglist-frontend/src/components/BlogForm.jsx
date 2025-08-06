import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createBlog } from '../reducers/blogReducer'
import { showNotification } from '../reducers/notificationReducer'

const BlogForm = ({ toggleRef }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      dispatch(createBlog({ title, author, url }))
      dispatch(showNotification(`A new blog "${title}" by ${author} added`, 'success'))
      setTitle('')
      setAuthor('')
      setUrl('')
      toggleRef?.current?.toggleVisibility()
    } catch {
      dispatch(showNotification('Failed to create blog', 'error'))
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        title <input value={title} onChange={({ target }) => setTitle(target.value)} />
      </div>
      <div>
        author <input value={author} onChange={({ target }) => setAuthor(target.value)} />
      </div>
      <div>
        url <input value={url} onChange={({ target }) => setUrl(target.value)} />
      </div>
      <button type="submit">create</button>
    </form>
  )
}

export default BlogForm
