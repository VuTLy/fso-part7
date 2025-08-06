import { createSlice } from '@reduxjs/toolkit'

const initialState = { message: null, type: null }

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setNotification(state, action) {
      return action.payload
    },
    clearNotification() {
      return { message: null, type: null }
    }
  }
})

export const { setNotification, clearNotification } = notificationSlice.actions

export const showNotification = (message, type = 'success', timeInSeconds = 3) => {
    return (dispatch) => {
        dispatch(setNotification({ message, type }))
        setTimeout(() => {
            dispatch(clearNotification())
        }, timeInSeconds * 1000)

    }
}

export default notificationSlice.reducer