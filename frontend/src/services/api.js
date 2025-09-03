import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api'; // API Gateway

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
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

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// Patient API
export const patientAPI = {
  getProfile: (id) => api.get(`/patients/${id}`),
  updateProfile: (id, data) => api.put(`/patients/${id}`, data),
};

// Provider API
export const providerAPI = {
  getAllProviders: () => api.get('/providers'),
  getProvider: (id) => api.get(`/providers/${id}`),
};

// Appointment API
export const appointmentAPI = {
  bookAppointment: (data) => api.post('/appointments', data),
  getPatientAppointments: (patientId) => api.get(`/appointments/patient/${patientId}`),
  getProviderAppointments: (providerId) => api.get(`/appointments/provider/${providerId}`),
  getAllAppointments: () => api.get('/appointments'),
  updateAppointmentStatus: (appointmentId, status) => 
    api.put(`/appointments/${appointmentId}/status`, { status }),
};

// Wellness Service API
export const wellnessAPI = {
  getAllServices: () => api.get('/services'),
  enrollInService: (data) => api.post('/services/enroll', data),
  getPatientEnrollments: (patientId) => api.get(`/services/enrollments/${patientId}`),
};

// Payment API
export const paymentAPI = {
  processPayment: (data) => api.post('/payments', data),
  getPatientPayments: (patientId) => api.get(`/payments/${patientId}`),
};

// Health Records API
export const healthRecordAPI = {
  addHealthRecord: (data) => api.post('/health-records', data),
  getPatientHealthRecords: (patientId) => api.get(`/health-records/patient/${patientId}`),
};

// Provider Availability API
export const availabilityAPI = {
  addAvailability: (data) => api.post('/availability', data),
  getProviderAvailability: (providerId) => api.get(`/availability/${providerId}`),
};

// Admin API
export const adminAPI = {
  getReports: () => api.get('/admin/reports'),
};

export default api;