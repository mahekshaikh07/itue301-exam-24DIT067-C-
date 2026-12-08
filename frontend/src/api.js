import axios from 'axios';

// Base URL comes from Vite env variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach the JWT to every request (AuthContext stores it in localStorage)
api.interceptors.request.use((config) => {
  try {
    const saved = JSON.parse(localStorage.getItem('auth') || 'null');
    if (saved?.token) config.headers.Authorization = `Bearer ${saved.token}`;
  } catch {
    /* ignore corrupted storage */
  }
  return config;
});

export default api;
