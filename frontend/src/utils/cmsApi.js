// API helpers for Services, Products, and Portfolio (Our Work) — MongoDB MERN Integration

const RAW_API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_API_URL) ||
  '';
const API_BASE = String(RAW_API_BASE).trim().replace(/\/+$/, '');

async function safeParseJson(res) {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Backend API returned HTTP ${res.status} (non-JSON). Please verify VITE_API_URL is set to your deployed backend URL.`
    );
  }
  return res.json();
}

/* ==================== SERVICES ==================== */
export async function fetchDynamicServicesApi() {
  try {
    const res = await fetch(`${API_BASE}/api/services`);
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function createServiceApi(payload, token) {
  const res = await fetch(`${API_BASE}/api/services`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to create service');
  return json.data;
}

export async function updateServiceApi(id, payload, token) {
  const res = await fetch(`${API_BASE}/api/services/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update service');
  return json.data;
}

export async function deleteServiceApi(id, token) {
  const res = await fetch(`${API_BASE}/api/services/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to delete service');
  return true;
}

/* ==================== PRODUCTS ==================== */
export async function fetchDynamicProductsApi() {
  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchDynamicProductBySlugApi(slug) {
  try {
    const res = await fetch(`${API_BASE}/api/products/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export async function createProductApi(payload, token) {
  const res = await fetch(`${API_BASE}/api/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to create product');
  return json.data;
}

export async function updateProductApi(id, payload, token) {
  const res = await fetch(`${API_BASE}/api/products/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update product');
  return json.data;
}

export async function deleteProductApi(id, token) {
  const res = await fetch(`${API_BASE}/api/products/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to delete product');
  return true;
}

/* ==================== PORTFOLIO / OUR WORK ==================== */
export async function fetchDynamicPortfolioApi() {
  try {
    const res = await fetch(`${API_BASE}/api/portfolio`);
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function createPortfolioApi(payload, token) {
  const res = await fetch(`${API_BASE}/api/portfolio`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to add portfolio item');
  return json.data;
}

export async function updatePortfolioApi(id, payload, token) {
  const res = await fetch(`${API_BASE}/api/portfolio/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update portfolio item');
  return json.data;
}

export async function deletePortfolioApi(id, token) {
  const res = await fetch(`${API_BASE}/api/portfolio/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to delete portfolio item');
  return true;
}

/* ==================== ENQUIRIES / LEADS ==================== */
export async function fetchEnquiriesApi(token) {
  const res = await fetch(`${API_BASE}/api/enquiries`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const json = await res.json();
  if (!res.ok || !json.success) return [];
  return Array.isArray(json.data) ? json.data : [];
}

export async function updateEnquiryStatusApi(id, status, token) {
  const res = await fetch(`${API_BASE}/api/enquiries/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to update status');
  return json.data;
}

export async function deleteEnquiryApi(id, token) {
  const res = await fetch(`${API_BASE}/api/enquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to delete enquiry');
  return true;
}
