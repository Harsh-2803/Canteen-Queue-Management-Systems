import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Stall APIs
export const getAllStalls = () => api.get('/menu/stalls');
export const getStallById = (id) => api.get(`/menu/stalls/${id}`);

// Menu APIs
export const getMenuItems = (stallId) => api.get(`/menu/stall/${stallId}/items`);
export const getMenuItemById = (id) => api.get(`/menu/items/${id}`);

// Order APIs
export const createOrder = (orderData) => api.post('/orders/create', orderData);
export const createWalkinOrder = (orderData) => api.post('/orders/walkin', orderData);
export const getOrder = (orderId) => api.get(`/orders/${orderId}`);
export const getActiveOrders = (stallId) => api.get(`/orders/stall/${stallId}/active`);
export const updateOrderStatus = (orderId, status) => 
  api.put(`/orders/${orderId}/status`, { status });
export const trackOrder = (tokenNumber, stallId) => 
  api.get(`/orders/track/${tokenNumber}/stall/${stallId}`);

// Payment APIs
export const createPaymentOrder = (orderId) => 
  api.post('/payment/create-order', { orderId });
export const verifyPayment = (paymentData) => 
  api.post('/payment/verify', paymentData);

export default api;
