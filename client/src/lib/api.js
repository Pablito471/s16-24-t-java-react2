import axios from 'axios';

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token a todas las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sportify_jwt_access');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sportify_jwt_access');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// ============ AUTH ============
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
};

// ============ CUSTOMERS ============
export const customersAPI = {
  getAll: (params) => api.get('/customers', { params }),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post('/customers', data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
};

// ============ EMPLOYEES ============
export const employeesAPI = {
  getAll: (params) => api.get('/employees', { params }),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
};

// ============ COMPLEXES ============
export const complexesAPI = {
  getAll: (params) => api.get('/complexes', { params }),
  getById: (id) => api.get(`/complexes/${id}`),
  create: (data) => api.post('/complexes', data),
  update: (id, data) => api.put(`/complexes/${id}`, data),
  delete: (id) => api.delete(`/complexes/${id}`),
};

// ============ MEMBERSHIPS ============
export const membershipsAPI = {
  getAll: (params) => api.get('/memberships', { params }),
  getById: (id) => api.get(`/memberships/${id}`),
  getByCustomer: (customerId) => api.get(`/memberships/customer/${customerId}`),
  create: (data) => api.post('/memberships', data),
  update: (id, data) => api.put(`/memberships/${id}`, data),
  delete: (id) => api.delete(`/memberships/${id}`),
};

// ============ ATTENDANCES ============
export const attendancesAPI = {
  getAll: (params) => api.get('/attendances', { params }),
  getById: (id) => api.get(`/attendances/${id}`),
  getByCustomer: (customerId, params) => api.get(`/attendances/customer/${customerId}`, { params }),
  getByComplex: (complexId, params) => api.get(`/attendances/complex/${complexId}`, { params }),
  create: (data) => api.post('/attendances', data),
  delete: (id) => api.delete(`/attendances/${id}`),
};

// ============ WORKOUT SESSIONS ============
export const workoutSessionsAPI = {
  getAll: (params) => api.get('/workout-sessions', { params }),
  getById: (id) => api.get(`/workout-sessions/${id}`),
  getByComplex: (complexId, params) => api.get(`/workout-sessions/complex/${complexId}`, { params }),
  create: (data) => api.post('/workout-sessions', data),
  update: (id, data) => api.put(`/workout-sessions/${id}`, data),
  delete: (id) => api.delete(`/workout-sessions/${id}`),
};

// ============ USERS ============
export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export default api;
