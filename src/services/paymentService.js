import { apiRequest } from './apiClient';

export function getMyPayments() {
  return apiRequest('/payments');
}

export function createPayment(payload) {
  return apiRequest('/payments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updatePayment(id, payload) {
  return apiRequest(`/payments/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deletePayment(id) {
  return apiRequest(`/payments/${id}`, {
    method: 'DELETE',
  });
}
