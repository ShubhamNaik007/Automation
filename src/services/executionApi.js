import { api } from './api';
import { unwrap } from '../utils/unwrap';

export const executionApi = {
  getRun: (runId) => unwrap(api.get(`/api/execution-runs/${runId}`)),
  getAllureReport: (runId) => unwrap(api.get(`/api/execution-runs/${runId}/allure-report`)),
  getAllureFileUrl: (runId, resourcePath) => `${api.defaults.baseURL}/api/execution-runs/${runId}/allure-report/files/${resourcePath}`,
};
