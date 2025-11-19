import axios from 'axios';

const api = axios.create({
  baseURL: '/api/admin'
});

export const getDashboardStats = () => api.get('/dashboard');
export const getPhones = () => api.get('/phones');
export const provisionPhone = (areaCode) => api.post('/phones', { areaCode });
export const uploadKnowledgeBase = (formData) => api.post('/upload-kb', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const createAgent = (config) => api.post('/agent', config);
