import axios from 'axios'
const baseUrl = '/api/users'

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const getById = async (id) => {
  const { data } = await axios.get(`${baseUrl}/${id}`)
  return data
}


export default { getAll, getById }
