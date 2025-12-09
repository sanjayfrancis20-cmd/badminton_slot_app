import api from './api';

// PUBLIC
export const fetchCourts = () => api.get('/public/courts');
export const fetchCoaches = () => api.get('/public/coaches');
export const fetchEquipment = () => api.get('/public/equipment');

export const pricePreview = (payload) => api.post('/bookings/price-preview', payload);

export const createBooking = (payload) => api.post('/bookings', payload);

export const cancelBooking = (id) => api.patch(`/bookings/${id}/cancel`);

export const getMyBookings = (userId) =>
  api.get('/public/bookings/my', { params: { userId } });
