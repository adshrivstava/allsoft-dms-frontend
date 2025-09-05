import axios from 'axios'
import { getBaseUrl } from './settings'

// Creates a pre-configured axios instance that injects 'token' header if available.
const http = axios.create({
  baseURL: getBaseUrl(),
  headers: { 'Content-Type': 'application/json' }
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    // The API expects a custom header named 'token' (from Postman collection)
    config.headers['token'] = token
  }
  return config
})

export default http
