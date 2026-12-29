export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api'
).replace(/\/+$/, '');

export const TOKEN_STORAGE_KEY = 'tp_payment_jwt';
