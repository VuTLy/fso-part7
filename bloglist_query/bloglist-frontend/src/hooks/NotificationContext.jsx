import { createContext, useReducer, useContext } from 'react'

const NotificationContext = createContext()

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTIFICATION':
      return { message: action.payload.message, type: action.payload.type }
    case 'CLEAR_NOTIFICATION':
      return { message: null, type: null }
    default:
      return state
  }
}


export const NotificationProvider = ({ children }) => {
    const [state, dispatch] = useReducer(notificationReducer, {
      message: null,
      type: null
    })
  
    // Helper function to show notifications with timeout
    const showNotification = (message, type = 'success', seconds = 3) => {
        dispatch({ type: 'SET_NOTIFICATION', payload: { message, type } })
        setTimeout(() => {
            dispatch({ type: 'CLEAR_NOTIFICATION' })
        }, seconds * 1000)
    }

    return (
        <NotificationContext.Provider value={{ state, showNotification }}>
            {children}
        </NotificationContext.Provider>
    ) 
}


export const useNotification = () => {
  return useContext(NotificationContext)
}