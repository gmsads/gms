import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  PlusCircle,
  Edit3,
  Trash2,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  FileText,
  Layers,
  Database,
  Search,
  Image as ImageIcon,
  Upload,
  Users,
  UserPlus,
  KeyRound,
  ShieldCheck,
  Briefcase,
  Package,
  Inbox,
  X
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import {
  ManageServicesPanel,
  ManageProductsPanel,
  ManagePortfolioPanel,
  ManageEnquiriesPanel
} from '../components/admin/AdminCatalogPanels';
import {
  fetchDynamicServicesApi,
  fetchDynamicProductsApi,
  fetchDynamicPortfolioApi,
  fetchEnquiriesApi
} from '../utils/cmsApi';
import {
  blogCategories,
  fetchBlogsFromApi,
  adminLoginApi,
  verifyAdminTokenApi,
  createBlogApi,
  updateBlogApi,
  deleteBlogApi,
  uploadImageApi,
  fetchAdminsApi,
  createAdminApi,
  deleteAdminApi,
  changePasswordApi
} from '../data/blogs';

const ADMIN_TOKEN_KEY = 'gms_admin_token';
const SELECTABLE_CATEGORIES = blogCategories.filter((c) => c !== 'All Posts');

const INITIAL_FORM = {
  title: '',
  slug: '',
  category: SELECTABLE_CATEGORIES[0] || 'Mobile Van & Transit',
  author: 'Global Marketing Solutions',
  readTime: '4 min read',
  image: '',
  excerpt: '',
  tags: '',
  content: ''
};

const INITIAL_ADMIN_FORM = {
  name: '',
  username: '',
  role: 'admin',
  password: '',
  confirmPassword: ''
};

const INITIAL_PASSWORD_FORM = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
};

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export default function AdminDashboard() {
  const [token, setToken] = useState(() => sessionStorage.getItem(ADMIN_TOKEN_KEY) || '');
  const [authChecking, setAuthChecking] = useState(Boolean(token));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState('blogs');

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Blog management state
  const [blogs, setBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Create / Edit Blog form state
  const [form, setForm] = useState(INITIAL_FORM);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const fileInputRef = useRef(null);

  // Admin management state
  const [admins, setAdmins] = useState([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [adminForm, setAdminForm] = useState(INITIAL_ADMIN_FORM);
  const [creatingAdmin, setCreatingAdmin] = useState(false);
  const [deletingAdminId, setDeletingAdminId] = useState(null);

  // Change password state
  const [passwordForm, setPasswordForm] = useState(INITIAL_PASSWORD_FORM);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // Dynamic Services, Products & Our Work (Portfolio) state
  const [dynamicServices, setDynamicServices] = useState([]);
  const [dynamicProducts, setDynamicProducts] = useState([]);
  const [dynamicPortfolio, setDynamicPortfolio] = useState([]);
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  // Enquiries / Leads state
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Global feedback banner
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback((prev) => (prev.message === message ? { type: '', message: '' } : prev));
    }, 5000);
  };

  // Verify existing session token on mount
  useEffect(() => {
    if (!token) {
      setAuthChecking(false);
      setIsAuthenticated(false);
      setCurrentAdmin(null);
      return;
    }

    let mounted = true;
    verifyAdminTokenApi(token).then(({ valid, admin }) => {
      if (!mounted) return;
      if (valid) {
        setIsAuthenticated(true);
        setCurrentAdmin(admin);
      } else {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        setToken('');
        setIsAuthenticated(false);
        setCurrentAdmin(null);
      }
      setAuthChecking(false);
    });

    return () => {
      mounted = false;
    };
  }, [token]);

  const loadBlogs = useCallback(async () => {
    setLoadingBlogs(true);
    try {
      const data = await fetchBlogsFromApi();
      setBlogs(Array.isArray(data) ? data : []);
    } finally {
      setLoadingBlogs(false);
    }
  }, []);

  const loadAdmins = useCallback(async () => {
    if (!token) return;
    setLoadingAdmins(true);
    try {
      const data = await fetchAdminsApi(token);
      setAdmins(data);
    } catch (err) {
      showFeedback('error', err.message || 'Could not load admin accounts.');
    } finally {
      setLoadingAdmins(false);
    }
  }, [token]);

  const loadCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      const [svcs, prods, port] = await Promise.all([
        fetchDynamicServicesApi(),
        fetchDynamicProductsApi(),
        fetchDynamicPortfolioApi()
      ]);
      setDynamicServices(svcs);
      setDynamicProducts(prods);
      setDynamicPortfolio(port);
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  const loadEnquiries = useCallback(async () => {
    if (!token) return;
    setLoadingEnquiries(true);
    try {
      const list = await fetchEnquiriesApi(token);
      setEnquiries(list);
    } finally {
      setLoadingEnquiries(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated) {
      loadBlogs();
      loadAdmins();
      loadCatalog();
      loadEnquiries();
    }
  }, [isAuthenticated, loadBlogs, loadAdmins, loadCatalog, loadEnquiries]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const res = await adminLoginApi(username, password);
      sessionStorage.setItem(ADMIN_TOKEN_KEY, res.token);
      setToken(res.token);
      setCurrentAdmin(res.admin || { username });
      setIsAuthenticated(true);
      setUsername('');
      setPassword('');
    } catch (err) {
      setLoginError(err.message || 'Login failed. Check your credentials and backend server.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken('');
    setIsAuthenticated(false);
    setCurrentAdmin(null);
    setEditingId(null);
    setForm(INITIAL_FORM);
    setAdminForm(INITIAL_ADMIN_FORM);
    setPasswordForm(INITIAL_PASSWORD_FORM);
    setActiveTab('blogs');
  };

  const handleTitleChange = (value) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugManuallyEdited ? prev.slug : slugify(value)
    }));
  };

  const handleContentChange = (value) => {
    const words = value.trim() ? value.trim().split(/\s+/).length : 0;
    const mins = Math.max(1, Math.ceil(words / 200));
    setForm((prev) => ({
      ...prev,
      content: value,
      readTime: `${mins} min read`
    }));
  };

  const handleImageFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setFeedback({ type: '', message: '' });
    try {
      const uploadedUrl = await uploadImageApi(file, token);
      setForm((prev) => ({ ...prev, image: uploadedUrl }));
      showFeedback('success', 'Cover image uploaded successfully.');
    } catch (err) {
      showFeedback('error', err.message || 'Image upload failed.');
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setEditingId(null);
    setSlugManuallyEdited(false);
  };

  const handleStartEdit = (blog) => {
    setActiveTab('blogs');
    setEditingId(blog._id || blog.slug);
    setSlugManuallyEdited(true);
    setForm({
      title: blog.title || '',
      slug: blog.slug || '',
      category: blog.category || SELECTABLE_CATEGORIES[0],
      author: blog.author || 'Global Marketing Solutions',
      readTime: blog.readTime || '4 min read',
      image: blog.image || '',
      excerpt: blog.excerpt || '',
      tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : '',
      content: Array.isArray(blog.content) ? blog.content.join('\n\n') : blog.content || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitBlog = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    if (!form.image.trim()) {
      showFeedback('error', 'Please upload a cover image or enter an image URL.');
      return;
    }

    const paragraphs = form.content
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) {
      showFeedback('error', 'Please enter article content before publishing.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: slugify(form.slug || form.title),
      category: form.category.trim(),
      author: form.author.trim() || 'Global Marketing Solutions',
      readTime: form.readTime.trim() || '4 min read',
      image: form.image.trim(),
      excerpt: form.excerpt.trim(),
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      content: paragraphs
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateBlogApi(editingId, payload, token);
        showFeedback('success', 'Blog post updated successfully in MongoDB.');
      } else {
        await createBlogApi(payload, token);
        showFeedback('success', 'New blog post published successfully to MongoDB!');
      }
      resetForm();
      await loadBlogs();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to save blog post.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBlog = async (blog) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${blog.title}"?`
    );
    if (!confirmed) return;

    const identifier = blog._id || blog.slug;
    setDeletingId(identifier);
    try {
      await deleteBlogApi(identifier, token);
      if (editingId === identifier) {
        resetForm();
      }
      showFeedback('success', `Deleted "${blog.title}" from MongoDB.`);
      await loadBlogs();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to delete blog post.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    if (adminForm.password.length < 8) {
      showFeedback('error', 'Password must be at least 8 characters long.');
      return;
    }

    if (adminForm.password !== adminForm.confirmPassword) {
      showFeedback('error', 'Password and Confirm Password do not match.');
      return;
    }

    setCreatingAdmin(true);
    try {
      await createAdminApi(
        {
          name: adminForm.name.trim(),
          username: adminForm.username.trim(),
          role: adminForm.role,
          password: adminForm.password
        },
        token
      );
      setAdminForm(INITIAL_ADMIN_FORM);
      showFeedback('success', `Admin account "${adminForm.username.trim()}" created successfully.`);
      await loadAdmins();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to create admin account.');
    } finally {
      setCreatingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (adminItem) => {
    const confirmed = window.confirm(
      `Remove admin access for "${adminItem.username}"? They will no longer be able to sign in.`
    );
    if (!confirmed) return;

    setDeletingAdminId(adminItem.id);
    try {
      await deleteAdminApi(adminItem.id, token);
      showFeedback('success', `Admin "${adminItem.username}" removed successfully.`);
      await loadAdmins();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to remove admin.');
    } finally {
      setDeletingAdminId(null);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    if (passwordForm.newPassword.length < 8) {
      showFeedback('error', 'New password must be at least 8 characters long.');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showFeedback('error', 'New password and Confirm password do not match.');
      return;
    }

    setUpdatingPassword(true);
    try {
      const res = await changePasswordApi(passwordForm, token);
      if (res.token) {
        sessionStorage.setItem(ADMIN_TOKEN_KEY, res.token);
        setToken(res.token);
      }
      setPasswordForm(INITIAL_PASSWORD_FORM);
      showFeedback('success', 'Your password has been updated securely.');
    } catch (err) {
      showFeedback('error', err.message || 'Failed to update password.');
    } finally {
      setUpdatingPassword(false);
    }
  };

  const filteredBlogs = blogs.filter((b) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (b.title || '').toLowerCase().includes(q) ||
      (b.category || '').toLowerCase().includes(q) ||
      (b.slug || '').toLowerCase().includes(q)
    );
  });

  const uniqueCategoriesCount = new Set(blogs.map((b) => b.category).filter(Boolean)).size;

  return (
    <>
      <SEOHead
        title="Admin Dashboard — Blog Management | Global Marketing Solutions (GMS)"
        description="GMS Admin Dashboard to publish, edit, and manage real blog articles stored in MongoDB."
        canonicalPath="/admin"
        noindex
      />

      {/* Compact Dark Header */}
      <section className="bg-gms-dark-gradient text-white py-6 sm:py-8 border-b border-white/10">
        <div className="container-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-heading font-black uppercase tracking-[0.25em] text-amber-300">
              <Lock className="w-3.5 h-3.5" />
              GMS Content Management
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-black text-white mt-1">
              Blog Admin Dashboard
            </h1>
            {isAuthenticated && currentAdmin && (
              <p className="text-xs text-white/75 mt-1">
                Signed in as{' '}
                <strong className="text-amber-300">{currentAdmin.username}</strong>{' '}
                <span className="uppercase text-[10px] px-1.5 py-0.5 rounded bg-white/10 border border-white/15 ml-1">
                  {currentAdmin.role || 'admin'}
                </span>
              </p>
            )}
          </div>

          {isAuthenticated && (
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-heading font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
              >
                <span>View Live Blog</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  loadBlogs();
                  loadAdmins();
                  loadCatalog();
                  loadEnquiries();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-heading font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingBlogs || loadingAdmins || loadingCatalog || loadingEnquiries ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-heading font-bold bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-400/30 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-ivory min-h-[65vh]">
        <div className="container-luxury">
          {authChecking ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-heading font-semibold text-ink-muted">
                Verifying admin session...
              </p>
            </div>
          ) : !isAuthenticated ? (
            /* LOGIN CARD */
            <div className="max-w-md mx-auto bg-surface rounded-2xl border border-border shadow-editorial p-6 sm:p-8">
              <div className="text-center space-y-2 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gms-gradient text-white flex items-center justify-center mx-auto shadow-md">
                  <Lock className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-extrabold text-ink">Admin Sign In</h2>
                <p className="text-xs text-ink-muted">
                  Sign in with your GMS administrator credentials to create and manage blog posts.
                </p>
              </div>

              {loginError && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-heading font-bold text-ink mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-ink mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 transition-opacity disabled:opacity-60"
                >
                  {loginLoading ? 'Signing In...' : 'Sign In to Dashboard'}
                </button>
              </form>
            </div>
          ) : (
            /* AUTHENTICATED DASHBOARD */
            <div className="space-y-6">
              {/* STATS ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className="bg-surface rounded-xl border border-amber-300/70 hover:border-amber-400 p-4 flex items-center gap-3.5 shadow-sm text-left transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                    <Inbox className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                      Members Enquired
                    </p>
                    <p className="font-heading text-2xl font-black text-ink">
                      {enquiries.length}
                    </p>
                  </div>
                </button>

                <div className="bg-surface rounded-xl border border-border p-4 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-brand-indigo/10 text-brand-indigo flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                      Published Blogs
                    </p>
                    <p className="font-heading text-2xl font-black text-ink">{blogs.length}</p>
                  </div>
                </div>

                <div className="bg-surface rounded-xl border border-border p-4 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                      Active Categories
                    </p>
                    <p className="font-heading text-2xl font-black text-ink">
                      {uniqueCategoriesCount}
                    </p>
                  </div>
                </div>

                <div className="bg-surface rounded-xl border border-border p-4 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                      Admin Accounts
                    </p>
                    <p className="font-heading text-2xl font-black text-ink">{admins.length}</p>
                  </div>
                </div>

                <div className="bg-surface rounded-xl border border-border p-4 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-muted">
                      Database Source
                    </p>
                    <p className="font-heading text-sm font-extrabold text-emerald-700">
                      MongoDB Atlas (Live)
                    </p>
                  </div>
                </div>
              </div>

              {/* NAVIGATION TABS */}
              <div className="bg-surface rounded-xl border border-border p-2 flex flex-wrap items-center gap-2 shadow-sm">
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'enquiries'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <Inbox className="w-4 h-4" />
                  <span>Enquiries ({enquiries.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('blogs')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'blogs'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Manage Blogs ({blogs.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('services')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'services'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Manage Services ({dynamicServices.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'products'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>Manage Products ({dynamicProducts.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('portfolio')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'portfolio'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Manage Our Work ({dynamicPortfolio.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('admins')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'admins'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Manage Admins ({admins.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('security')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider transition-all ${
                    activeTab === 'security'
                      ? 'bg-gms-gradient text-white shadow-sm'
                      : 'text-ink hover:bg-ivory'
                  }`}
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Change Password</span>
                </button>
              </div>

              {/* FEEDBACK BANNER */}
              {feedback.message && (
                <div
                  className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span className="font-medium">{feedback.message}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeedback({ type: '', message: '' })}
                    className="opacity-70 hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* TAB: ENQUIRIES / QUOTATION LEADS */}
              {activeTab === 'enquiries' && (
                <ManageEnquiriesPanel
                  token={token}
                  enquiries={enquiries}
                  loading={loadingEnquiries}
                  onReload={loadEnquiries}
                  showFeedback={showFeedback}
                />
              )}

              {/* TAB: MANAGE SERVICES */}
              {activeTab === 'services' && (
                <ManageServicesPanel
                  token={token}
                  dynamicServices={dynamicServices}
                  dynamicProducts={dynamicProducts}
                  loading={loadingCatalog}
                  onReload={loadCatalog}
                  showFeedback={showFeedback}
                />
              )}

              {/* TAB: MANAGE PRODUCTS */}
              {activeTab === 'products' && (
                <ManageProductsPanel
                  token={token}
                  dynamicServices={dynamicServices}
                  dynamicProducts={dynamicProducts}
                  loading={loadingCatalog}
                  onReload={loadCatalog}
                  showFeedback={showFeedback}
                />
              )}

              {/* TAB: MANAGE OUR WORK (PORTFOLIO) */}
              {activeTab === 'portfolio' && (
                <ManagePortfolioPanel
                  token={token}
                  dynamicPortfolio={dynamicPortfolio}
                  dynamicProducts={dynamicProducts}
                  loading={loadingCatalog}
                  onReload={loadCatalog}
                  showFeedback={showFeedback}
                />
              )}

              {/* TAB 1: BLOGS MANAGEMENT */}
              {activeTab === 'blogs' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* LEFT: CREATE / EDIT FORM */}
                  <div className="lg:col-span-5 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
                      <div className="flex items-center gap-2">
                        {editingId ? (
                          <Edit3 className="w-4 h-4 text-amber-500" />
                        ) : (
                          <PlusCircle className="w-4 h-4 text-brand-indigo" />
                        )}
                        <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
                          {editingId ? 'Edit Blog Article' : 'Create New Blog'}
                        </h2>
                      </div>

                      {editingId && (
                        <button
                          type="button"
                          onClick={resetForm}
                          className="text-xs font-heading font-bold text-ink-muted hover:text-ink"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                    <form onSubmit={handleSubmitBlog} className="space-y-4">
                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Blog Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.title}
                          onChange={(e) => handleTitleChange(e.target.value)}
                          placeholder="e.g. How Mobile Van Advertising Boosts Local Sales"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          URL Slug *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.slug}
                          onChange={(e) => {
                            setSlugManuallyEdited(true);
                            setForm((prev) => ({ ...prev, slug: e.target.value }));
                          }}
                          placeholder="auto-generated-from-title"
                          className="w-full px-3 py-2 rounded-lg text-xs font-mono bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-heading font-bold text-ink mb-1">
                            Category *
                          </label>
                          <select
                            required
                            value={form.category}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, category: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                          >
                            {SELECTABLE_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-heading font-bold text-ink mb-1">
                            Read Time
                          </label>
                          <input
                            type="text"
                            value={form.readTime}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, readTime: e.target.value }))
                            }
                            placeholder="4 min read"
                            className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Author
                        </label>
                        <input
                          type="text"
                          value={form.author}
                          onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
                          placeholder="Global Marketing Solutions"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      {/* COVER IMAGE UPLOAD + URL */}
                      <div className="space-y-2">
                        <label className="block text-xs font-heading font-bold text-ink">
                          Cover Image * (Upload File or Paste URL)
                        </label>

                        <div className="flex items-center gap-2">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            onChange={handleImageFileSelect}
                            className="hidden"
                          />
                          <button
                            type="button"
                            disabled={uploadingImage}
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-heading font-bold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/25 hover:bg-brand-indigo/15 transition-colors disabled:opacity-60 flex-shrink-0"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                          </button>

                          <input
                            type="text"
                            required
                            value={form.image}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, image: e.target.value }))
                            }
                            placeholder="or paste https://... image URL"
                            className="w-full px-3 py-2 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                          />
                        </div>
                        <p className="text-[11px] text-ink-muted">
                          Supports JPG, PNG, WEBP, GIF up to 5 MB.
                        </p>

                        {form.image && (
                          <div className="relative rounded-lg overflow-hidden border border-border aspect-[16/9] bg-primary/5">
                            <img
                              src={form.image}
                              alt="Cover preview"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, image: '' }))}
                              title="Remove image"
                              className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white hover:bg-black/80"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Short Excerpt *
                        </label>
                        <textarea
                          required
                          rows={2}
                          value={form.excerpt}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                          }
                          placeholder="Brief summary shown on the blog listing card..."
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Tags (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={form.tags}
                          onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))}
                          placeholder="Mobile Van Advertising, Hyderabad, Outdoor Branding"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Article Content *
                        </label>
                        <textarea
                          required
                          rows={7}
                          value={form.content}
                          onChange={(e) => handleContentChange(e.target.value)}
                          placeholder={
                            'Write your full blog post here.\n\nLeave a blank line between paragraphs.\n\n• Start a line with "• " for bullet points.'
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting || uploadingImage}
                        className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 transition-opacity disabled:opacity-60"
                      >
                        {submitting
                          ? editingId
                            ? 'Saving Changes...'
                            : 'Publishing Blog...'
                          : editingId
                          ? 'Save Changes'
                          : 'Publish Blog to Website'}
                      </button>
                    </form>
                  </div>

                  {/* RIGHT: PUBLISHED BLOGS LIST */}
                  <div className="lg:col-span-7 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3.5 mb-5">
                      <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
                        Published Blogs ({blogs.length})
                      </h2>

                      <div className="relative w-full sm:w-64">
                        <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search blogs..."
                          className="w-full pl-9 pr-3 py-1.5 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>
                    </div>

                    {loadingBlogs ? (
                      <div className="py-12 flex flex-col items-center justify-center gap-3">
                        <div className="w-7 h-7 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                        <p className="text-xs text-ink-muted">Loading real blogs from MongoDB...</p>
                      </div>
                    ) : filteredBlogs.length === 0 ? (
                      <div className="py-12 text-center space-y-2 border border-dashed border-border rounded-xl bg-ivory/60 px-4">
                        <ImageIcon className="w-8 h-8 text-ink-muted/50 mx-auto" />
                        <p className="font-heading text-sm font-bold text-ink">
                          {blogs.length === 0
                            ? 'No blog posts published yet'
                            : 'No matching blog posts found'}
                        </p>
                        <p className="text-xs text-ink-muted max-w-sm mx-auto">
                          {blogs.length === 0
                            ? 'Use the form on the left to publish your first real blog article. It will immediately appear on the website.'
                            : 'Try a different search keyword.'}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        {filteredBlogs.map((blog) => {
                          const identifier = blog._id || blog.slug;
                          const isEditing = editingId === identifier;
                          return (
                            <div
                              key={identifier}
                              className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row gap-3.5 ${
                                isEditing
                                  ? 'border-amber-400 bg-amber-50/40'
                                  : 'border-border bg-ivory/50 hover:border-brand-indigo/40'
                              }`}
                            >
                              <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full sm:w-28 h-28 sm:h-20 rounded-lg object-cover border border-border flex-shrink-0 bg-primary/5"
                              />

                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2 text-[10px] font-heading font-bold uppercase tracking-wider">
                                  <span className="px-2 py-0.5 rounded bg-brand-indigo/10 text-brand-indigo">
                                    {blog.category}
                                  </span>
                                  <span className="text-ink-muted">{blog.date}</span>
                                  <span className="text-ink-muted">• {blog.readTime}</span>
                                </div>

                                <h3 className="font-heading text-sm font-extrabold text-ink line-clamp-2">
                                  {blog.title}
                                </h3>

                                <p className="text-xs text-ink-muted line-clamp-2">
                                  {blog.excerpt}
                                </p>

                                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                                  <Link
                                    to={`/blog/${blog.slug}`}
                                    target="_blank"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-surface border border-border text-ink hover:text-brand-indigo hover:border-brand-indigo transition-colors"
                                  >
                                    <span>View</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </Link>

                                  <button
                                    type="button"
                                    onClick={() => handleStartEdit(blog)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 transition-colors"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                    <span>Edit</span>
                                  </button>

                                  <button
                                    type="button"
                                    disabled={deletingId === identifier}
                                    onClick={() => handleDeleteBlog(blog)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 transition-colors disabled:opacity-50"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>
                                      {deletingId === identifier ? 'Deleting...' : 'Delete'}
                                    </span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: MANAGE ADMINS */}
              {activeTab === 'admins' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* CREATE NEW ADMIN */}
                  <div className="lg:col-span-5 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
                    <div className="flex items-center gap-2 border-b border-border pb-3.5 mb-5">
                      <UserPlus className="w-4 h-4 text-brand-indigo" />
                      <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
                        Create New Admin
                      </h2>
                    </div>

                    <form onSubmit={handleCreateAdmin} className="space-y-4">
                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Display Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={adminForm.name}
                          onChange={(e) =>
                            setAdminForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="e.g. Swathi Chary"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Username *
                        </label>
                        <input
                          type="text"
                          required
                          value={adminForm.username}
                          onChange={(e) =>
                            setAdminForm((prev) => ({ ...prev, username: e.target.value }))
                          }
                          placeholder="e.g. gms_editor"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                        <p className="text-[11px] text-ink-muted mt-1">
                          3–32 characters (letters, numbers, dots, hyphens, underscores).
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Role
                        </label>
                        <select
                          value={adminForm.role}
                          onChange={(e) =>
                            setAdminForm((prev) => ({ ...prev, role: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        >
                          <option value="admin">Admin</option>
                          <option value="superadmin">Super Admin</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Password * (min 8 characters)
                        </label>
                        <input
                          type="password"
                          required
                          minLength={8}
                          value={adminForm.password}
                          onChange={(e) =>
                            setAdminForm((prev) => ({ ...prev, password: e.target.value }))
                          }
                          placeholder="Enter a strong password"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-ink mb-1">
                          Confirm Password *
                        </label>
                        <input
                          type="password"
                          required
                          minLength={8}
                          value={adminForm.confirmPassword}
                          onChange={(e) =>
                            setAdminForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
                          }
                          placeholder="Re-enter password"
                          className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={creatingAdmin}
                        className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 transition-opacity disabled:opacity-60"
                      >
                        {creatingAdmin ? 'Creating Admin...' : 'Create Admin Account'}
                      </button>
                    </form>
                  </div>

                  {/* EXISTING ADMINS LIST */}
                  <div className="lg:col-span-7 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
                      <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
                        Active Admin Accounts ({admins.length})
                      </h2>
                      <span className="inline-flex items-center gap-1 text-[11px] font-heading font-bold text-emerald-700">
                        <ShieldCheck className="w-4 h-4" />
                        Scrypt Hashed
                      </span>
                    </div>

                    {loadingAdmins ? (
                      <div className="py-10 flex justify-center">
                        <div className="w-7 h-7 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {admins.map((item) => {
                          const isSelf = currentAdmin?.id === item.id;
                          return (
                            <div
                              key={item.id}
                              className="p-4 rounded-xl border border-border bg-ivory/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-heading text-sm font-extrabold text-ink">
                                    {item.name || item.username}
                                  </span>
                                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-indigo/10 text-brand-indigo">
                                    {item.role}
                                  </span>
                                  {isSelf && (
                                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                                      You
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-ink-muted">
                                  Username: <strong className="text-ink">{item.username}</strong> •
                                  Created by: {item.createdBy || 'system'}
                                </p>
                              </div>

                              {!isSelf && (
                                <button
                                  type="button"
                                  disabled={deletingAdminId === item.id}
                                  onClick={() => handleDeleteAdmin(item)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 transition-colors disabled:opacity-50 self-start sm:self-center"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>
                                    {deletingAdminId === item.id ? 'Removing...' : 'Remove'}
                                  </span>
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: CHANGE / UPDATE PASSWORD */}
              {activeTab === 'security' && (
                <div className="max-w-lg mx-auto bg-surface rounded-2xl border border-border shadow-editorial p-6 sm:p-7">
                  <div className="flex items-center gap-2 border-b border-border pb-3.5 mb-5">
                    <KeyRound className="w-5 h-5 text-brand-indigo" />
                    <div>
                      <h2 className="font-heading text-lg font-extrabold text-ink">
                        Change / Update Password
                      </h2>
                      <p className="text-xs text-ink-muted">
                        Updating your password immediately invalidates older login sessions.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleChangePassword} className="space-y-4">
                    <div>
                      <label className="block text-xs font-heading font-bold text-ink mb-1">
                        Current Password *
                      </label>
                      <input
                        type="password"
                        required
                        value={passwordForm.currentPassword}
                        onChange={(e) =>
                          setPasswordForm((prev) => ({
                            ...prev,
                            currentPassword: e.target.value
                          }))
                        }
                        placeholder="Enter your current password"
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-heading font-bold text-ink mb-1">
                        New Password * (min 8 characters)
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={passwordForm.newPassword}
                        onChange={(e) =>
                          setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))
                        }
                        placeholder="Enter your new password"
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-heading font-bold text-ink mb-1">
                        Confirm New Password *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={passwordForm.confirmPassword}
                        onChange={(e) =>
                          setPasswordForm((prev) => ({
                            ...prev,
                            confirmPassword: e.target.value
                          }))
                        }
                        placeholder="Re-enter your new password"
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={updatingPassword}
                      className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 transition-opacity disabled:opacity-60"
                    >
                      {updatingPassword ? 'Updating Password...' : 'Update Password'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
