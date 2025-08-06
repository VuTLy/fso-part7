import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import blogService from '../services/blogs'
import { useNotification } from './NotificationContext'

export const useBlogs = () => {
  const queryClient = useQueryClient()
  const { showNotification } = useNotification()

  // Fetch blogs
  const blogsQuery = useQuery({
    queryKey: ['blogs'],
    queryFn: blogService.getAll
  })

  // Create blog mutation
  const createBlogMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: (newBlog) => {
      queryClient.invalidateQueries(['blogs'])
      showNotification(`A new blog "${newBlog.title}" by ${newBlog.author} added`)
    },
    onError: () => {
      showNotification('Failed to create blog', 'error')
    }
  })

  // Update blog mutation
  const updateBlogMutation = useMutation({
    mutationFn: ({ id, updatedBlog }) => blogService.update(id, updatedBlog),
    onSuccess: () => {
      queryClient.invalidateQueries(['blogs'])
    },
    onError: () => {
      showNotification('Failed to update blog', 'error')
    }
  })

  // Delete blog mutation
  const deleteBlogMutation = useMutation({
    mutationFn: (id) => blogService.remove(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries(['blogs'])
      showNotification('Blog deleted')
    },
    onError: () => {
      showNotification('Failed to delete blog', 'error')
    }
  })

  const addCommentMutation = useMutation({
    mutationFn: ({ id, comment }) => blogService.addComment(id, comment),
    onSuccess: () => {
      queryClient.invalidateQueries(['blogs'])
    },
    onError: () => {
      showNotification('Failed to add comment', 'error')
    }
  })  

  return {
    blogsQuery,
    createBlog: createBlogMutation.mutate,
    updateBlog: updateBlogMutation.mutate,
    deleteBlog: deleteBlogMutation.mutate,
    addComment: addCommentMutation.mutate
  }
}
