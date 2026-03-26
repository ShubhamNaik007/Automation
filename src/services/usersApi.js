import { api } from './api';
import { unwrap } from '../utils/unwrap';

export const usersApi = {
  create: (payload) => unwrap(api.post('/api/users', payload)),
  getById: (id) => unwrap(api.get(`/api/users/${id}`)),
  getAll: () => unwrap(api.get('/api/users')),
  update: (id, payload) => unwrap(api.put(`/api/users/${id}`, payload)),
  delete: async (id) => { await api.delete(`/api/users/${id}`); },
};
