import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => {
    if (
      response.data &&
      typeof response.data === 'object' &&
      Object.prototype.hasOwnProperty.call(response.data, 'success') &&
      Object.prototype.hasOwnProperty.call(response.data, 'data')
    ) {
      response.data = response.data.data;
    }
    return response;
  },
  (error) => {
    // Global error handler
    if (error.response && error.response.status === 401) {
      // Clear token and context if unauthenticated
      localStorage.removeItem('token');
      localStorage.removeItem('lifeflow_user');
      window.location.href = '/login'; // Redirect to login
    }
    return Promise.reject(error);
  }
);

// --- Auth Service ---
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};

// --- Donor Service ---
export const donorService = {
  getAll: (params) => api.get('/donor', { params }),
  getById: (id) => api.get(`/donor/${id}`),
  register: (data) => api.post('/donor', data),
  update: (id, data) => api.put(`/donor/${id}`, data),
};

// --- Hospital Service ---
export const hospitalService = {
  getAll: (params) => api.get('/hospital', { params }),
  getById: (id) => api.get(`/hospital/${id}`),
  getInventory: (id) => api.get(`/hospital/${id}/inventory`),
};

// --- Blood Bank Service ---
export const bloodBankService = {
  getAll: (params) => api.get('/bloodbank', { params }),
  getPendingVerifications: (params) => api.get('/bloodbank/pending-verifications', { params }),
  verifyDonor: (data) => api.post('/bloodbank/verify-donor', data),
  getById: (id) => api.get(`/bloodbank/${id}`),
  updateInventory: (id, data) => api.patch(`/bloodbank/${id}/inventory`, data),
};

// --- Request Service ---
export const requestService = {
  create: (data) => api.post('/request', data),
  getById: (id) => api.get(`/request/${id}`),
  getAll: (params) => api.get('/request', { params }),
  cancel: (id) => api.patch(`/request/${id}/cancel`),
};

// --- Matching Service ---
export const matchingService = {
  findBlood: (params) => api.post('/matching/find', params),
};

// --- Execution Service ---
export const executionService = {
  getAttemptsByRequest: (requestId) => api.get(`/execution/request/${requestId}`),
  getBloodBankActiveAttempts: () => api.get('/execution/bloodbank/active'),
  getBloodBankStockRequests: () => api.get('/execution/bloodbank/stock-requests'),
  getDonorActiveAttempts: () => api.get('/execution/donor/active'),
  updateAttemptStatus: (attemptId, status) => api.patch(`/execution/attempt/${attemptId}/status`, { status }),
  markNotInStock: (requestId) => api.patch(`/execution/bloodbank/request/${requestId}/not-in-stock`),
};

export default api;
