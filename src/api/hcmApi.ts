import axios from 'axios';

const API_BASE = 'http://localhost:8081';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptors can be added here if needed for auth tokens, etc.
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// Employee API functions
export const getKaryawan = () => apiClient.get('/karyawan');
export const tambahKaryawan = (data: any) => apiClient.post('/karyawan', data);
export const updateKaryawan = (id: number, data: any) => apiClient.put(`/karyawan/${id}`, data);
export const hapusKaryawan = (id: number) => apiClient.delete(`/karyawan/${id}`);

// Leave API functions
export const ajukanCuti = (data: any) => apiClient.post('/cuti/ajukan', data);
export const riwayatCuti = (id: number) => apiClient.get(`/cuti/riwayat/${id}`);
export const updateCuti = (id: number, data: any) => apiClient.put(`/cuti/${id}`, data);

// Export the API client for any custom requests
export default apiClient;