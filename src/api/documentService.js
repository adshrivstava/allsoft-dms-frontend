import http from './http'

// Fetch tag suggestions for autocomplete
export const fetchTags = (term='') => {
  return http.post('/documentTags', { term })
}

// Upload a file with metadata; API expects multipart/form-data with fields 'file' and 'data'
export const uploadDocument = (file, payload) => {
  const fd = new FormData()
  fd.append('file', file)
  // 'data' is expected as JSON string per Postman collection
  fd.append('data', JSON.stringify(payload))
  return http.post('/saveDocumentEntry', fd, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

// Search documents by filters (major/minor/date/tags/user/pagination/search)
export const searchDocuments = (filters) => {
  return http.post('/searchDocumentEntry', filters)
}
