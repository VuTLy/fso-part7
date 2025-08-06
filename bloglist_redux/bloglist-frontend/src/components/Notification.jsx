import { useSelector } from "react-redux"

function Notification() {
  const notification = useSelector(state => state.notification) // object {message, type}

  if (!notification || !notification.message) return null

  const className = notification.type === 'error' ? 'error' : 'success'

  return (
    <div className={className}>
      {notification.message}
    </div>
  )
}

export default Notification
