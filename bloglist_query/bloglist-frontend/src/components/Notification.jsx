import { Alert } from 'react-bootstrap'
import { useNotification } from "../hooks/NotificationContext"

function Notification() {
  const { state } = useNotification()
  const { message, type } = state

  if (!message) return null

  const variant = type === 'error' ? 'error' : 'success'

  return (
    <div className="container mt-3">
      <Alert variant={variant}>
        {message}
      </Alert>
    </div>
  )
}

export default Notification
