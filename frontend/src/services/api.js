import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

export const todoService = {
  getAll:   ()        => api.get('/api/todos'),
  getById:  (id)      => api.get(`/api/todos/${id}`),
  create:   (todo)    => api.post('/api/todos', todo),
  update:   (id, todo)=> api.put(`/api/todos/${id}`, todo),
  toggle:   (id)      => api.patch(`/api/todos/${id}/toggle`),
  delete:   (id)      => api.delete(`/api/todos/${id}`),
}

export const systemService = {
  health: () => api.get('/health'),
  about:  () => api.get('/about'),
}
