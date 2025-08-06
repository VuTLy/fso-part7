import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

const Blog = ({ blog, user, updateBlog, handleDelete }) => {
  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div className='blog' style={blogStyle}>
      <div className='blog-title'>
        <Link to={`/blogs/${blog.id}`} >
          {blog.title} {blog.author}
        </Link>
      </div>
    </div>
  )
}

Blog.propTypes = {
  blog: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    url: PropTypes.string,
    likes: PropTypes.number,
    user: PropTypes.shape({
      username: PropTypes.string,
      name: PropTypes.string
    })
  }).isRequired,
  user: PropTypes.shape({
    username: PropTypes.string.isRequired
  }),
  updateBlog: PropTypes.func.isRequired,
  handleDelete: PropTypes.func.isRequired
}

export default Blog
