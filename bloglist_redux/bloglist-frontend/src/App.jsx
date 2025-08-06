import { Routes, Route, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import Notification from './components/Notification'
import LoginPage from './pages/LoginPage'
import BlogsPage from './pages/BlogsPage'
import UsersPage from './pages/UsersPage'
import UserDetailsPage from './pages/UserDetailsPage'
import BlogDetailsPage from './pages/BlogDetailsPage'
import { clearUser } from './reducers/userReducer'
import { showNotification } from './reducers/notificationReducer'

const App = () => {
  const user = useSelector(state => state.user)
  const dispatch = useDispatch()

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    dispatch(clearUser())
    dispatch(showNotification('Logged out', 'success'))
  }

  return (
    <div>
      <Notification />
      {user && (
        <nav>
          <Link to="/">blogs</Link> |{' '}
          <Link to="/users">users</Link> |{' '}
          <span>{user.name} logged in <button onClick={handleLogout}>logout</button></span>
        </nav>
      )}

      <Routes>
        {!user ? (
          <Route path="*" element={<LoginPage />} />
        ) : (
          <>
            <Route path="/" element={<BlogsPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:id" element={<UserDetailsPage />} />
            <Route path="/blogs/:id" element={<BlogDetailsPage />} />
          </>
        )}
      </Routes>
    </div>
  )
}

export default App
