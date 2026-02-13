import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data)
};

// User
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getStats: () => api.get('/users/stats'),
  getLeaderboard: () => api.get('/users/leaderboard')
};

// Medicines
export const medicineAPI = {
  getAll: () => api.get('/medicines'),
  create: (data) => api.post('/medicines', data),
  get: (id) => api.get(`/medicines/${id}`),
  update: (id, data) => api.put(`/medicines/${id}`, data),
  delete: (id) => api.delete(`/medicines/${id}`)
};

// Tasks
export const taskAPI = {
  getAll: (params) => api.get('/tasks', { params }),
  getToday: () => api.get('/tasks/today'),
  getHistory: (days = 30) => api.get(`/tasks/history?days=${days}`),
  complete: (id) => api.post(`/tasks/complete/${id}`),
  skip: (id) => api.post(`/tasks/skip/${id}`),
  generate: (date) => api.post('/tasks/generate', { date })
};

// Achievements
export const achievementAPI = {
  getAll: () => api.get('/achievements'),
  getUser: () => api.get('/achievements/user'),
  get: (id) => api.get(`/achievements/${id}`)
};

// Streaks
export const streakAPI = {
  getInfo: () => api.get('/streaks'),
  getCalendar: (month, year) => api.get('/streaks/calendar', { params: { month, year } })
};

// Puzzles
export const puzzleAPI = {
  getAll: (params) => api.get('/puzzles', { params }),
  generate: (type, difficulty) => api.post('/puzzles/generate', { type, difficulty }),
  get: (id) => api.get(`/puzzles/${id}`),
  complete: (id, answer, timeSpent) => api.post(`/puzzles/${id}/complete`, { answer, timeSpent }),
  getHint: (id) => api.post(`/puzzles/${id}/hint`)
};

export default api;
