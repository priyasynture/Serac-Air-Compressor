const TOKEN_KEY = 'serac_admin_token';

export function getAdminToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function apiRequest(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  const isFormData = options.body instanceof FormData;
  if (!isFormData && options.body !== undefined && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const token = options.auth ? getAdminToken() : '';
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(path, {
    method: options.method || 'GET',
    headers,
    body:
      isFormData || options.body === undefined
        ? options.body
        : JSON.stringify(options.body),
  });

  if (options.responseType === 'blob') {
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    return response.blob();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || `Request failed (${response.status})`);
    err.status = response.status;
    err.fieldErrors = data.errors || null;
    throw err;
  }
  return data;
}

export function fetchPublicSite() {
  return apiRequest('/api/site');
}

export function submitEnquiry(payload) {
  return apiRequest('/api/enquiries', { method: 'POST', body: payload });
}

export function adminLogin(email, password) {
  return apiRequest('/api/auth/login', { method: 'POST', body: { email, password } });
}

export function adminMe() {
  return apiRequest('/api/auth/me', { auth: true });
}

export async function adminUploadImage(file) {
  const form = new FormData();
  form.append('image', file);
  return apiRequest('/api/admin/upload', { method: 'POST', body: form, auth: true });
}

export async function adminExportEnquiriesCsv() {
  const blob = await apiRequest('/api/admin/enquiries/export.csv', {
    auth: true,
    responseType: 'blob',
  });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'serac-enquiries.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}
