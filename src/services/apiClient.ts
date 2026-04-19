import axios from 'axios'
import { API_BASE_URL } from '../utils/constants'
import { logger } from '../utils/logger'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new Event('auth:logout'))
    }
    logger.error('API error', error.response?.data ?? error.message)
    return Promise.reject(error)
  }
)

export default apiClient
