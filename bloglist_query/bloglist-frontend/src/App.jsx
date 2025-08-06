import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { Navbar, Nav, Button } from 'react-bootstrap'
import Users from './components/Users'
import User from './components/User'
import BlogsPage from './components/BlogPage'
import BlogDetails from './components/BlogDetails'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import { useNotification } from './hooks/NotificationContext'
import { useUser } from './hooks/UserContext'
import '../index.css'

const App = () => {
  const { showNotification } = useNotification()
  const { user, dispatch } = useUser()
  const navigate = useNavigate()

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    dispatch({ type: 'LOGOUT' })
    showNotification('Logged out')
    navigate('/')
  }

  if (!user) {
    return (
      <div>
        <Notification />
        <LoginForm />
      </div>
    )
  }

  return (
    <div className="container">
      <Notification />
      
      <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark" className="mb-3">
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              blogs
            </Nav.Link>
            <Nav.Link as={Link} to="/users">
              users
            </Nav.Link>
          </Nav>
          <Nav>
            <Navbar.Text className="me-2">
              {user.name} logged in
            </Navbar.Text>
            <Button
              variant="outline-light"
              size="sm"
              onClick={handleLogout}
            >
              logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
  
      <Routes>
        <Route path="/" element={<BlogsPage user={user} />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<User />} />
        <Route path="/blogs/:id" element={<BlogDetails user={user} />} />
      </Routes>
    </div>
  )  
}

export default App
