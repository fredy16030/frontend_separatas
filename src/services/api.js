import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_URL,
});

export const separataService = {
  getAll: () => api.get('/separatas/'),
  getById: (id) => api.get(`/separatas/${id}/`),
  create: (data) => api.post('/separatas/', data),
  update: (id, data) => api.put(`/separatas/${id}/`, data),
  delete: (id) => api.delete(`/separatas/${id}/`),
};

export const productService = {
  getAll: () => api.get('/products/'),
};

export default api;
