import { Form, Button } from 'react-bootstrap'
import { useState } from 'react'
import loginService from '../services/login'
import { useUser } from '../hooks/UserContext'
import { useNotification } from '../hooks/NotificationContext'

function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const { dispatch } = useUser()
  const { showNotification } = useNotification()

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const userData = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(userData))
      dispatch({ type: 'LOGIN', payload: userData })
      setUsername('')
      setPassword('')
      showNotification(`Welcome ${userData.name}`)
    } catch (error) {
      showNotification('Wrong username or password', 'error')
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-3">
          <Form.Label>Username:</Form.Label>
          <Form.Control
            type="text"
            name="username"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
            required
            minLength={3}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password:</Form.Label>
          <Form.Control
            type="password"
            name="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            required
            minLength={3}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Login
        </Button>
      </Form>
    </div>
  )
}

export default LoginForm
