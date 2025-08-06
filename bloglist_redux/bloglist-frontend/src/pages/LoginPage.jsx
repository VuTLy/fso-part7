import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import LoginForm from '../components/LoginForm'
import blogService from '../services/blogs'
import loginService from '../services/login'
import { setUser } from '../reducers/userReducer'
import { showNotification } from '../reducers/notificationReducer'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()

  useEffect(() => {
    const savedUser = window.localStorage.getItem('loggedBlogAppUser')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      dispatch(setUser(userData))
      blogService.setToken(userData.token)
    }
  }, [dispatch])

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const userData = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(userData))
      blogService.setToken(userData.token)
      dispatch(setUser(userData))
      setUsername('')
      setPassword('')
      dispatch(showNotification(`Welcome ${userData.name}`, 'success'))
    } catch {
      dispatch(showNotification('Wrong username or password', 'error'))
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <LoginForm
        username={username}
        password={password}
        setUsername={setUsername}
        setPassword={setPassword}
        handleLogin={handleLogin}
      />
    </div>
  )
}

export default LoginPage
