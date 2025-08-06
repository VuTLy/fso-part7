import { createSlice } from "@reduxjs/toolkit"
import blogService from '../services/blogs'

const blogSlice = createSlice({
    name: 'blogs',
    initialState: [],
    reducers: {
        setBlogs(state, action) {
            return action.payload
        },
        appendBlog(state, action) {
            state.push(action.payload)
        },
        updateBlogInState(state, action) {
            const updatedBlog = action.payload
            return state.map(blog => blog.id === updatedBlog.id ? updatedBlog : blog)
        },
        removeBlogFromState(state, action) {
            const id = action.payload
            return state.filter(blog => blog.id !== id)
        }
    }
})


export const { setBlogs, appendBlog, updateBlogInState, removeBlogFromState } = blogSlice.actions

// Async action creators
export const initializeBlogs = () => {
  return async dispatch => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs))
  }
}

export const createBlog = (blogData) => {
  return async dispatch => {
    const newBlog = await blogService.create(blogData)
    dispatch(appendBlog(newBlog))
  }
}

export const updateBlog = (id, updatedBlogData) => {
  return async dispatch => {
    const updatedBlog = await blogService.update(id, updatedBlogData)
    dispatch(updateBlogInState(updatedBlog))
  }
}

export const deleteBlog = (id) => {
  return async dispatch => {
    await blogService.remove(id)
    dispatch(removeBlogFromState(id))
  }
}

export const addCommentToBlog = (id, comment) => {
  return async dispatch => {
    const updatedBlog = await blogService.addComment(id, comment)
    dispatch(updateBlogInState(updatedBlog))
  }
}

export default blogSlice.reducer