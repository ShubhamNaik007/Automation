import { api } from './api';
import { unwrap } from '../utils/unwrap';

export const projectsApi = {
  create: (payload) => unwrap(api.post('/api/projects', payload)),
  getById: (id) => unwrap(api.get(`/api/projects/${id}`)),
  getByUser: (userId) => unwrap(api.get(`/api/projects/user/${userId}`)),
  getAll: () => unwrap(api.get('/api/projects')),
  update: (id, payload) => unwrap(api.put(`/api/projects/${id}`, payload)),
  delete: async (id) => { await api.delete(`/api/projects/${id}`); },
};
