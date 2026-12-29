import { apiRequest } from './apiClient';

export function getAdminPayments(filters = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      params.set(key, String(value).trim());
    }
  }
  const query = params.toString();
  return apiRequest(`/admin/payments${query ? `?${query}` : ''}`);
}
