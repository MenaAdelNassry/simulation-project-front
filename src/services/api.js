import axios from 'axios';

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const runSimulation = (data) => API.post('/simulate', data);
export const getHistory = () => API.get('/simulate/history');
export const getReportById = (id) => API.get(`/simulate/${id}`);

export default API;