import { api } from './api';
import { unwrap } from '../utils/unwrap';

export const aiTestsApi = {
  generate: (payload) => unwrap(api.post('/api/ai-tests/generate', payload)),
  saveAndExecute: (id, payload) => unwrap(api.post(`/api/ai-tests/${id}/save-execute`, payload)),
  getById: (id) => unwrap(api.get(`/api/ai-tests/${id}`)),
  update: (id, payload) => unwrap(api.put(`/api/ai-tests/${id}`, payload)),
  getAll: () => unwrap(api.get('/api/ai-tests')),
  delete: (id) => unwrap(api.delete(`/api/ai-tests/${id}`)),
};
