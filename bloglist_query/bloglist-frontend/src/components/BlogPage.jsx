import { Table } from 'react-bootstrap'
import { useRef } from 'react'
import Blog from './Blog'
import BlogForm from './BlogForm'
import Togglable from './Togglable'
import { useBlogs } from '../hooks/useBlogs'

const BlogsPage = ({ user }) => {
  const { blogsQuery, createBlog, updateBlog, deleteBlog } = useBlogs()
  const blogFormRef = useRef()

  if (blogsQuery.isLoading) return <div>Loading blogs...</div>
  if (blogsQuery.isError) return <div>Error loading blogs</div>

  const blogsSortedByLikes = [...blogsQuery.data].sort((a, b) => b.likes - a.likes)

  const handleCreateBlog = (blog) => {
    createBlog(blog)
    blogFormRef.current.toggleVisibility() // close form after creation
  }

  return (
    <div>
      <h2>Blogs</h2>
      <Togglable buttonLabel="create new blog" ref={blogFormRef}>
        <BlogForm createBlog={handleCreateBlog} />
      </Togglable>
      <Table striped>
        <tbody>
          {blogsSortedByLikes.map(blog => (
              <tr key={blog.id}>
                <td>
                  <Blog
                    blog={blog}
                    user={user}
                    updateBlog={updateBlog}
                    handleDelete={deleteBlog}
                  />
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
    </div>
  )
}

export default BlogsPage
