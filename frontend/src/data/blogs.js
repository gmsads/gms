// Blog categories & real MongoDB MERN API helpers for Global Marketing Solutions (GMS)

export const blogCategories = [
  'All Posts',
  'Mobile Van & Transit',
  'Signage & LED Boards',
  'Outdoor & Events',
  'Printing & Branding',
  'Marketing Tips'
];

// No dummy data — blogs are loaded exclusively from MongoDB via the backend API
export const defaultBlogs = [];

export function getAllBlogs() {
  return [];
}

export function getBlogBySlug() {
  return null;
}

// Backend API helpers (MERN Stack MongoDB Integration)
const RAW_API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_API_URL) ||
  '';
const API_BASE = String(RAW_API_BASE).trim().replace(/\/+$/, '');

async function safeParseJson(res) {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Backend API returned HTTP ${res.status} (non-JSON). Please set VITE_API_URL to your deployed backend URL and redeploy the frontend.`
    );
  }
  return res.json();
}

export async function fetchBlogsFromApi({ category, search } = {}) {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'All Posts') params.append('category', category);
    if (search && search.trim()) params.append('search', search.trim());

    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/api/blogs${qs}`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const result = await res.json();
    return Array.isArray(result.data) ? result.data : [];
  } catch (err) {
    console.warn('[Blogs API] Failed to fetch blogs from backend:', err.message);
    return [];
  }
}

export async function fetchBlogBySlugFromApi(slug) {
  try {
    const res = await fetch(`${API_BASE}/api/blogs/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const result = await res.json();
    return result.data || null;
  } catch (err) {
    console.warn(`[Blogs API] Failed to fetch blog '${slug}' from backend:`, err.message);
    return null;
  }
}

export async function adminLoginApi(username, password) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const result = await safeParseJson(res);
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Invalid admin credentials');
  }
  return result;
}

export async function verifyAdminTokenApi(token) {
  try {
    const res = await fetch(`${API_BASE}/api/admin/verify`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) return { valid: false, admin: null };
    const result = await res.json();
    return { valid: Boolean(result.success), admin: result.admin || null };
  } catch {
    return { valid: false, admin: null };
  }
}

export async function uploadImageApi(file, token) {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_BASE}/api/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to upload image');
  }
  if (/^https?:\/\//i.test(result.url)) {
    return result.url;
  }
  return API_BASE ? `${API_BASE}${result.url}` : result.url;
}

export async function fetchAdminsApi(token) {
  const res = await fetch(`${API_BASE}/api/admin/users`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to load admin accounts');
  }
  return Array.isArray(result.data) ? result.data : [];
}

export async function createAdminApi(adminData, token) {
  const res = await fetch(`${API_BASE}/api/admin/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(adminData)
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to create admin account');
  }
  return result.data;
}

export async function deleteAdminApi(id, token) {
  const res = await fetch(`${API_BASE}/api/admin/users/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to delete admin account');
  }
  return true;
}

export async function changePasswordApi(payload, token) {
  const res = await fetch(`${API_BASE}/api/admin/change-password`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to update password');
  }
  return result;
}

export async function createBlogApi(blogData, token) {
  const res = await fetch(`${API_BASE}/api/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(blogData)
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to create blog post');
  }
  return result.data;
}

export async function updateBlogApi(identifier, blogData, token) {
  const res = await fetch(`${API_BASE}/api/blogs/${encodeURIComponent(identifier)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(blogData)
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to update blog post');
  }
  return result.data;
}

export async function deleteBlogApi(identifier, token) {
  const res = await fetch(`${API_BASE}/api/blogs/${encodeURIComponent(identifier)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  const result = await res.json();
  if (!res.ok || !result.success) {
    throw new Error(result.message || 'Failed to delete blog post');
  }
  return true;
}
