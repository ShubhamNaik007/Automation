import { api } from './api';

export const projectMembersApi = {
  add: (payload) => api.post('/api/project-members', payload).then((r) => r.data),
  getByProject: (projectId) => api.get(`/api/project-members/project/${projectId}`).then((r) => r.data),
  getByUser: (userId) => api.get(`/api/project-members/user/${userId}`).then((r) => r.data),
  updateRole: (memberId, payload) => api.put(`/api/project-members/${memberId}`, payload).then((r) => r.data),
  delete: async (memberId) => { await api.delete(`/api/project-members/${memberId}`); },
};
