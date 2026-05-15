import axios from 'axios';

// const BASE_URL = '/api';

// const api = axios.create({ baseURL: BASE_URL });
const BASE_URL = 'https://employe-ken-ful.duckdns.org/api';

const api = axios.create({ 
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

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