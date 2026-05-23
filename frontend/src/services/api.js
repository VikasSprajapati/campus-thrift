import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

api.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(localStorage.getItem('ct_user'));
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  } catch {}
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ct_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// Products
export const getProducts = (params) => api.get('/products', { params });
export const getProductById = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const markAsSold = (id) => api.put(`/products/${id}/sold`);
export const getMyListings = () => api.get('/products/my-listings');

// Users
export const getProfile = () => api.get('/users/profile');
export const updateProfile = (data) => api.put('/users/profile', data);
export const getSellerProfile = (id) => api.get(`/users/${id}`);

// Favorites
export const getFavorites = () => api.get('/favorites');
export const toggleFavorite = (productId) => api.post(`/favorites/${productId}`);
export const checkFavorite = (productId) => api.get(`/favorites/${productId}/check`);

// Admin
export const adminGetStats = () => api.get('/admin/stats');
export const adminGetUsers = () => api.get('/admin/users');
export const adminDeleteUser = (id) => api.delete(`/admin/users/${id}`);
export const adminGetProducts = () => api.get('/admin/products');
export const adminDeleteProduct = (id) => api.delete(`/admin/products/${id}`);

export default api;
