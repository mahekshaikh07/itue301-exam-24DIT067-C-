import axios from 'axios';

// Base URL comes from Vite env variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;