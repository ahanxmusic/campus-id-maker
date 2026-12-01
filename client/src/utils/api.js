import { handleLocalDemoApi } from './localDemoApi';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function getStoredToken() {
  return localStorage.getItem('campus_id_token');
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem('campus_id_token', token);
  } else {
    localStorage.removeItem('campus_id_token');
  }
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const isGitHubPages =
    typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');

  // When deployed to static GitHub Pages without an external VITE_API_URL, use persistent browser demo API
  if (isGitHubPages && !import.meta.env.VITE_API_URL) {
    return handleLocalDemoApi(path, options, token);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json') && response.status === 404) {
    return handleLocalDemoApi(path, options, token);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Request failed');
    error.status = response.status;
    error.errors = data.errors || null;
    throw error;
  }

  return data;
}

export async function uploadImage(endpoint, file) {
  const formData = new FormData();
  formData.append('image', file);
  return apiRequest(endpoint, {
    method: 'POST',
    body: formData,
  });
}
