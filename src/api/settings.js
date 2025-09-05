export const getBaseUrl = () => {
  // Single source of truth for the assignment API base
  // Example value from Postman: https://apis.allsoft.co/api/documentManagement
  return import.meta.env.VITE_API_BASE_URL || 'https://apis.allsoft.co/api/documentManagement'
}
