const api = (path, opts = {}) => {
  const token = localStorage.getItem('token')
  const headers = {}
  
  // Only set Content-Type if it's not already set (for FormData uploads)
  if (!opts.headers?.['Content-Type'] && !(opts.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }
  
  if (token) headers.Authorization = 'Bearer ' + token
  
  return fetch('http://localhost:5000/api' + path, { 
    ...opts, 
    headers: { ...headers, ...opts.headers }
  })
}
export default api

