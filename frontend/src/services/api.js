import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/tasks', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/tasks/${id}`);
    return data;
  },

  create: async (taskData) => {
    const { data } = await api.post('/tasks', taskData);
    return data;
  },

  update: async (id, taskData) => {
    const { data } = await api.put(`/tasks/${id}`, taskData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  },
};

export default api;
