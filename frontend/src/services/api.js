import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({ baseURL: BASE_URL });

// Employes
export const getAllEmployes = () => api.get('/employes');
export const getEmploye = (id) => api.get(`/employes/${id}`);
export const createEmploye = (data) => api.post('/employes', data);
export const updateEmploye = (id, data) => api.put(`/employes/${id}`, data);
export const deleteEmploye = (id) => api.delete(`/employes/${id}`);

// Salaires
export const getAllSalaires = () => api.get('/salaires');
export const getSalaireByEmploye = (id) => api.get(`/salaires/${id}`);

// Stats
export const getStats = () => api.get('/stats');
export const getChartData = () => api.get('/stats/chart');