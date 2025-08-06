import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import usersService from '../services/users'

const User = () => {
  const { id } = useParams()

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ['user', id],
    queryFn: () => usersService.getById(id)
  })

  if (isLoading) return <div>Loading user...</div>
  if (isError) return <div>Error loading user</div>

  if (!user) return null

  return (
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default User
