import api from './api';

// For admin routes, we send header x-admin=true to pass simple admin check.

const adminApi = api.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'x-admin': 'true'
  }
});

// Courts
export const adminGetCourts = () => adminApi.get('/admin/courts'); // optional, we didn't make this route in backend
export const adminCreateCourt = (data) => adminApi.post('/admin/courts', data);
export const adminUpdateCourt = (id, data) => adminApi.put(`/admin/courts/${id}`, data);
export const adminToggleCourt = (id) => adminApi.patch(`/admin/courts/${id}/toggle`);

// Equipment
export const adminCreateEquipment = (data) => adminApi.post('/admin/equipment', data);
export const adminUpdateEquipment = (id, data) => adminApi.put(`/admin/equipment/${id}`, data);

// Coaches
export const adminCreateCoach = (data) => adminApi.post('/admin/coaches', data);
export const adminUpdateCoach = (id, data) => adminApi.put(`/admin/coaches/${id}`, data);
export const adminToggleCoach = (id) => adminApi.patch(`/admin/coaches/${id}/toggle`);

// Pricing Rules
export const adminGetPricingRules = () => adminApi.get('/admin/pricing-rules');
export const adminCreatePricingRule = (data) => adminApi.post('/admin/pricing-rules', data);
export const adminUpdatePricingRule = (id, data) => adminApi.put(`/admin/pricing-rules/${id}`, data);
export const adminTogglePricingRule = (id) => adminApi.patch(`/admin/pricing-rules/${id}/toggle`);
