import React, { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Edit3,
  Trash2,
  ExternalLink,
  Upload,
  Search,
  Briefcase,
  Package,
  Image as ImageIcon,
  PhoneCall,
  Mail,
  MessageCircle,
  Building2,
  Clock,
  Inbox,
  X
} from 'lucide-react';
import { categories as staticCategories, superCategories } from '../../data/categories';
import { products as staticProducts } from '../../data/products';
import { portfolioCategories } from '../../data/portfolio';
import { uploadImageApi } from '../../data/blogs';
import {
  createServiceApi,
  updateServiceApi,
  deleteServiceApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
  createPortfolioApi,
  updatePortfolioApi,
  deletePortfolioApi,
  updateEnquiryStatusApi,
  deleteEnquiryApi
} from '../../utils/cmsApi';

const DIVISIONS = superCategories.filter((s) => s.id !== 'all');
const PORTFOLIO_CATS = portfolioCategories.filter((c) => c.id !== 'all');

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

/* ============================================================
   1. MANAGE SERVICES PANEL
   ============================================================ */
export function ManageServicesPanel({
  token,
  dynamicServices,
  dynamicProducts,
  loading,
  onReload,
  showFeedback
}) {
  const [form, setForm] = useState({
    name: '',
    slug: '',
    superCategory: DIVISIONS[0]?.id || 'outdoor-hoardings',
    intro: '',
    image: ''
  });
  const [slugManual, setSlugManual] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const fileRef = useRef(null);

  const resetForm = () => {
    setForm({
      name: '',
      slug: '',
      superCategory: DIVISIONS[0]?.id || 'outdoor-hoardings',
      intro: '',
      image: ''
    });
    setEditingId(null);
    setSlugManual(false);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageApi(file, token);
      setForm((prev) => ({ ...prev, image: url }));
      showFeedback('success', 'Service image uploaded.');
    } catch (err) {
      showFeedback('error', err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        slug: slugify(form.slug || form.name),
        superCategory: form.superCategory,
        intro: form.intro.trim(),
        image: form.image.trim()
      };
      if (editingId) {
        await updateServiceApi(editingId, payload, token);
        showFeedback('success', `Service "${payload.name}" updated.`);
      } else {
        await createServiceApi(payload, token);
        showFeedback('success', `Service "${payload.name}" added! You can now add products under it.`);
      }
      resetForm();
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to save service.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (svc) => {
    setEditingId(svc._id);
    setSlugManual(true);
    setForm({
      name: svc.name || '',
      slug: svc.slug || '',
      superCategory: svc.superCategory || DIVISIONS[0]?.id || 'outdoor-hoardings',
      intro: svc.intro || '',
      image: svc.image || ''
    });
  };

  const handleDelete = async (svc) => {
    if (!window.confirm(`Delete service "${svc.name}" from MongoDB?`)) return;
    setDeletingId(svc._id);
    try {
      await deleteServiceApi(svc._id, token);
      if (editingId === svc._id) resetForm();
      showFeedback('success', `Service "${svc.name}" deleted.`);
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to delete service.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Form */}
      <div className="lg:col-span-5 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
          <div className="flex items-center gap-2">
            {editingId ? (
              <Edit3 className="w-4 h-4 text-amber-500" />
            ) : (
              <PlusCircle className="w-4 h-4 text-brand-indigo" />
            )}
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
              {editingId ? 'Edit Service' : 'Add New Service'}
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Service Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => {
                const v = e.target.value;
                setForm((prev) => ({ ...prev, name: v, slug: slugManual ? prev.slug : slugify(v) }));
              }}
              placeholder="e.g. Acrylic Neon Sign Boards"
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">URL Slug *</label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => {
                setSlugManual(true);
                setForm((prev) => ({ ...prev, slug: e.target.value }));
              }}
              placeholder="auto-generated-from-name"
              className="w-full px-3 py-2 rounded-lg text-xs font-mono bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Division / Group *
            </label>
            <select
              value={form.superCategory}
              onChange={(e) => setForm((prev) => ({ ...prev, superCategory: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            >
              {DIVISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Short Intro / Description
            </label>
            <textarea
              rows={3}
              value={form.intro}
              onChange={(e) => setForm((prev) => ({ ...prev, intro: e.target.value }))}
              placeholder="Brief overview of what this service category covers..."
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-heading font-bold text-ink">
              Service Image (Optional)
            </label>
            <div className="flex items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-heading font-bold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/25 hover:bg-brand-indigo/15 shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : 'Upload'}</span>
              </button>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                placeholder="or paste image URL"
                className="w-full px-3 py-2 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || uploading}
            className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 disabled:opacity-60"
          >
            {submitting
              ? editingId
                ? 'Saving...'
                : 'Creating Service...'
              : editingId
              ? 'Save Service Changes'
              : 'Add Service to Website'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="lg:col-span-7 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
          <div>
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
              Custom Services in MongoDB ({dynamicServices.length})
            </h2>
            <p className="text-[11px] text-ink-muted">
              All {staticCategories.length} existing built-in services remain live automatically.
            </p>
          </div>
          <Link
            to="/services"
            target="_blank"
            className="inline-flex items-center gap-1 text-xs font-heading font-bold text-brand-indigo hover:underline"
          >
            <span>View /services</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-10 flex justify-center">
            <div className="w-7 h-7 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : dynamicServices.length === 0 ? (
          <div className="py-12 text-center space-y-2 border border-dashed border-border rounded-xl bg-ivory/60 px-4">
            <Briefcase className="w-8 h-8 text-ink-muted/50 mx-auto" />
            <p className="font-heading text-sm font-bold text-ink">No custom services added yet</p>
            <p className="text-xs text-ink-muted max-w-sm mx-auto">
              Use the form on the left to add a new service category, then add products under it from
              the Manage Products tab.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {dynamicServices.map((svc) => {
              const prodCount = dynamicProducts.filter((p) => p.categorySlug === svc.slug).length;
              return (
                <div
                  key={svc._id}
                  className="p-4 rounded-xl border border-border bg-ivory/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-sm font-extrabold text-ink">{svc.name}</h3>
                      <span className="text-[10px] font-heading font-bold uppercase px-2 py-0.5 rounded bg-brand-indigo/10 text-brand-indigo">
                        {prodCount} product{prodCount === 1 ? '' : 's'}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted line-clamp-2">
                      {svc.intro || `Slug: /products?category=${svc.slug}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/products?category=${svc.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-surface border border-border text-ink hover:text-brand-indigo"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleEdit(svc)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === svc._id}
                      onClick={() => handleDelete(svc)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{deletingId === svc._id ? '...' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   2. MANAGE PRODUCTS PANEL (Assign to ANY Existing or New Service!)
   ============================================================ */
export function ManageProductsPanel({
  token,
  dynamicServices,
  dynamicProducts,
  loading,
  onReload,
  showFeedback
}) {
  const allServices = useMemo(() => {
    const existingSlugs = new Set(staticCategories.map((c) => c.slug));
    const extras = dynamicServices.filter((s) => !existingSlugs.has(s.slug));
    return [...extras, ...staticCategories];
  }, [dynamicServices]);

  const [form, setForm] = useState({
    name: '',
    slug: '',
    categorySlug: allServices[0]?.slug || 'printing-service',
    price: '',
    primaryImage: '',
    description: '',
    features: '',
    specsText: ''
  });
  const [slugManual, setSlugManual] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const fileRef = useRef(null);

  const resetForm = () => {
    setForm({
      name: '',
      slug: '',
      categorySlug: allServices[0]?.slug || 'printing-service',
      price: '',
      primaryImage: '',
      description: '',
      features: '',
      specsText: ''
    });
    setEditingId(null);
    setSlugManual(false);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageApi(file, token);
      setForm((prev) => ({ ...prev, primaryImage: url }));
      showFeedback('success', 'Product image uploaded successfully.');
    } catch (err) {
      showFeedback('error', err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const parseSpecs = (text) => {
    const obj = {};
    String(text || '')
      .split('\n')
      .forEach((line) => {
        const idx = line.indexOf(':');
        if (idx > 0) {
          const k = line.slice(0, idx).trim();
          const v = line.slice(idx + 1).trim();
          if (k && v) obj[k] = v;
        }
      });
    return obj;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.primaryImage.trim()) {
      showFeedback('error', 'Please upload a product image or paste an image URL.');
      return;
    }

    const parentService = allServices.find((s) => s.slug === form.categorySlug);
    const payload = {
      name: form.name.trim(),
      slug: slugify(form.slug || form.name),
      categorySlug: form.categorySlug,
      categoryName: parentService?.name || form.categorySlug,
      superCategory: parentService?.superCategory || 'outdoor-hoardings',
      price: form.price.trim() || 'Custom Quotation',
      primaryImage: form.primaryImage.trim(),
      description: form.description.trim(),
      features: form.features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      specs: parseSpecs(form.specsText)
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateProductApi(editingId, payload, token);
        showFeedback('success', `Product "${payload.name}" updated.`);
      } else {
        await createProductApi(payload, token);
        showFeedback(
          'success',
          `Product "${payload.name}" added under "${payload.categoryName}"!`
        );
      }
      resetForm();
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to save product.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (prod) => {
    setEditingId(prod._id);
    setSlugManual(true);
    const specsLines = Object.entries(prod.specs || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    setForm({
      name: prod.name || '',
      slug: prod.slug || '',
      categorySlug: prod.categorySlug || allServices[0]?.slug || 'printing-service',
      price: prod.hasVerifiedPrice ? prod.price : '',
      primaryImage: prod.primaryImage || '',
      description: prod.description || '',
      features: Array.isArray(prod.features) ? prod.features.join('\n') : '',
      specsText: specsLines
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (prod) => {
    if (!window.confirm(`Delete product "${prod.name}" from MongoDB?`)) return;
    setDeletingId(prod._id);
    try {
      await deleteProductApi(prod._id, token);
      if (editingId === prod._id) resetForm();
      showFeedback('success', `Product "${prod.name}" deleted.`);
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to delete product.');
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = dynamicProducts.filter((p) => {
    if (categoryFilter !== 'all' && p.categorySlug !== categoryFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (p.name || '').toLowerCase().includes(q) ||
      (p.categoryName || '').toLowerCase().includes(q) ||
      (p.price || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Form */}
      <div className="lg:col-span-5 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
          <div className="flex items-center gap-2">
            {editingId ? (
              <Edit3 className="w-4 h-4 text-amber-500" />
            ) : (
              <PlusCircle className="w-4 h-4 text-brand-indigo" />
            )}
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
              {editingId ? 'Edit Product' : 'Add New Product'}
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Select Service Category * (Which Service this Product belongs to)
            </label>
            <select
              required
              value={form.categorySlug}
              onChange={(e) => setForm((prev) => ({ ...prev, categorySlug: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            >
              {dynamicServices.length > 0 && (
                <optgroup label="Custom Services (MongoDB)">
                  {dynamicServices.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              )}
              <optgroup label="Existing GMS Services (26)">
                {staticCategories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => {
                const v = e.target.value;
                setForm((prev) => ({ ...prev, name: v, slug: slugManual ? prev.slug : slugify(v) }));
              }}
              placeholder="e.g. Premium 6x6 Branded Demo Tent"
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-heading font-bold text-ink mb-1">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => {
                  setSlugManual(true);
                  setForm((prev) => ({ ...prev, slug: e.target.value }));
                }}
                placeholder="auto-generated"
                className="w-full px-3 py-2 rounded-lg text-xs font-mono bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold text-ink mb-1">
                Price (Optional)
              </label>
              <input
                type="text"
                value={form.price}
                onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                placeholder="e.g. Rs 4,500 / Piece"
                className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-heading font-bold text-ink">
              Product Cover Image * (Upload or URL)
            </label>
            <div className="flex items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-heading font-bold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/25 hover:bg-brand-indigo/15 shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
              </button>
              <input
                type="text"
                required
                value={form.primaryImage}
                onChange={(e) => setForm((prev) => ({ ...prev, primaryImage: e.target.value }))}
                placeholder="or paste image URL"
                className="w-full px-3 py-2 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>
            {form.primaryImage && (
              <div className="relative rounded-lg overflow-hidden border border-border aspect-[16/9] bg-primary/5">
                <img
                  src={form.primaryImage}
                  alt="Product preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, primaryImage: '' }))}
                  className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Product Description *
            </label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the product, material quality, usage, and benefits..."
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Key Highlights / Features (one per line)
            </label>
            <textarea
              rows={3}
              value={form.features}
              onChange={(e) => setForm((prev) => ({ ...prev, features: e.target.value }))}
              placeholder={'Weatherproof UV printing\nHeavy-duty steel frame\n100% on-time Hyderabad delivery'}
              className="w-full px-3 py-2 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Specifications (Optional — Key: Value per line)
            </label>
            <textarea
              rows={2}
              value={form.specsText}
              onChange={(e) => setForm((prev) => ({ ...prev, specsText: e.target.value }))}
              placeholder={'Size: 6x6 ft\nMaterial: Waterproof Tetron'}
              className="w-full px-3 py-2 rounded-lg text-xs font-mono bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || uploading}
            className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 disabled:opacity-60"
          >
            {submitting
              ? editingId
                ? 'Saving...'
                : 'Adding Product...'
              : editingId
              ? 'Save Product Changes'
              : 'Add Product to Website'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="lg:col-span-7 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-border pb-3.5 mb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
                All Database Products ({filtered.length} / {dynamicProducts.length})
              </h2>
              <p className="text-[11px] text-ink-muted">
                Full MongoDB CRUD — create, edit, or delete any product live on the website.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo sm:w-56"
            >
              <option value="all">All Services ({dynamicProducts.length})</option>
              {allServices.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products by name, service, price..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-10 flex justify-center">
            <div className="w-7 h-7 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center space-y-2 border border-dashed border-border rounded-xl bg-ivory/60 px-4">
            <Package className="w-8 h-8 text-ink-muted/50 mx-auto" />
            <p className="font-heading text-sm font-bold text-ink">No products matched your filter</p>
            <p className="text-xs text-ink-muted max-w-sm mx-auto">
              Try clearing your search or selecting &ldquo;All Services&rdquo;.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5 max-h-[760px] overflow-y-auto pr-1">
            {filtered.map((prod) => (
              <div
                key={prod._id}
                className="p-3.5 rounded-xl border border-border bg-ivory/50 hover:border-brand-indigo/40 flex flex-col sm:flex-row gap-3.5"
              >
                <img
                  src={prod.primaryImage}
                  alt={prod.name}
                  className="w-full sm:w-28 h-28 sm:h-20 rounded-lg object-cover border border-border shrink-0 bg-primary/5"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-heading font-bold uppercase tracking-wider">
                    <span className="px-2 py-0.5 rounded bg-brand-indigo/10 text-brand-indigo">
                      {prod.categoryName}
                    </span>
                    <span className="text-ink-muted">{prod.price}</span>
                  </div>
                  <h3 className="font-heading text-sm font-extrabold text-ink line-clamp-1">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2">{prod.description}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-1.5">
                    <Link
                      to={`/products/${prod.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-surface border border-border text-ink hover:text-brand-indigo"
                    >
                      <span>View Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleEdit(prod)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === prod._id}
                      onClick={() => handleDelete(prod)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{deletingId === prod._id ? '...' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   3. MANAGE OUR WORK / PORTFOLIO PANEL
   ============================================================ */
export function ManagePortfolioPanel({
  token,
  dynamicPortfolio,
  dynamicProducts,
  loading,
  onReload,
  showFeedback
}) {
  const [form, setForm] = useState({
    title: '',
    category: PORTFOLIO_CATS[0]?.id || 'mobile-van',
    format: '',
    location: 'Hyderabad, Telangana',
    image: '',
    productSlug: '',
    description: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const fileRef = useRef(null);

  const resetForm = () => {
    setForm({
      title: '',
      category: PORTFOLIO_CATS[0]?.id || 'mobile-van',
      format: '',
      location: 'Hyderabad, Telangana',
      image: '',
      productSlug: '',
      description: ''
    });
    setEditingId(null);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageApi(file, token);
      setForm((prev) => ({ ...prev, image: url }));
      showFeedback('success', 'Work project image uploaded.');
    } catch (err) {
      showFeedback('error', err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image.trim()) {
      showFeedback('error', 'Please upload a project photo or paste an image URL.');
      return;
    }

    const catObj = PORTFOLIO_CATS.find((c) => c.id === form.category);
    const payload = {
      title: form.title.trim(),
      category: form.category,
      categoryLabel: catObj?.label || form.category,
      format: form.format.trim() || catObj?.label || '',
      location: form.location.trim() || 'Hyderabad, Telangana',
      image: form.image.trim(),
      productSlug: form.productSlug.trim(),
      description: form.description.trim()
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updatePortfolioApi(editingId, payload, token);
        showFeedback('success', `Portfolio project "${payload.title}" updated.`);
      } else {
        await createPortfolioApi(payload, token);
        showFeedback('success', `Project "${payload.title}" added to Our Work!`);
      }
      resetForm();
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to save portfolio project.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      category: item.category || PORTFOLIO_CATS[0]?.id || 'mobile-van',
      format: item.format || '',
      location: item.location || 'Hyderabad, Telangana',
      image: item.image || '',
      productSlug: item.productSlug || '',
      description: item.description || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}" from Our Work?`)) return;
    setDeletingId(item._id);
    try {
      await deletePortfolioApi(item._id, token);
      if (editingId === item._id) resetForm();
      showFeedback('success', `Deleted "${item.title}" from Our Work.`);
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to delete item.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Form */}
      <div className="lg:col-span-5 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
          <div className="flex items-center gap-2">
            {editingId ? (
              <Edit3 className="w-4 h-4 text-amber-500" />
            ) : (
              <PlusCircle className="w-4 h-4 text-brand-indigo" />
            )}
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
              {editingId ? 'Edit Work Project' : 'Add to Our Work'}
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. L. B. Nagar Showroom Grand Launch LED Van"
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-heading font-bold text-ink mb-1">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              >
                {PORTFOLIO_CATS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-heading font-bold text-ink mb-1">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                placeholder="Hyderabad, Telangana"
                className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Format / Service Executed
            </label>
            <input
              type="text"
              value={form.format}
              onChange={(e) => setForm((prev) => ({ ...prev, format: e.target.value }))}
              placeholder="e.g. 3D LED Acrylic Sign Board"
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Link to Product (Optional)
            </label>
            <select
              value={form.productSlug}
              onChange={(e) => setForm((prev) => ({ ...prev, productSlug: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            >
              <option value="">-- No Linked Product --</option>
              {dynamicProducts.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
              {staticProducts.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-heading font-bold text-ink">
              Project Photo * (Upload or URL)
            </label>
            <div className="flex items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-heading font-bold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/25 hover:bg-brand-indigo/15 shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
              </button>
              <input
                type="text"
                required
                value={form.image}
                onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                placeholder="or paste image URL"
                className="w-full px-3 py-2 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
              />
            </div>
            {form.image && (
              <div className="relative rounded-lg overflow-hidden border border-border aspect-[16/9] bg-primary/5">
                <img src={form.image} alt="Project preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, image: '' }))}
                  className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-heading font-bold text-ink mb-1">
              Project Description *
            </label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Briefly describe the campaign or installation executed..."
              className="w-full px-3 py-2 rounded-lg text-sm bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || uploading}
            className="w-full py-2.5 px-4 rounded-lg text-xs font-heading font-extrabold uppercase tracking-wider bg-gms-gradient text-white hover:opacity-95 disabled:opacity-60"
          >
            {submitting
              ? editingId
                ? 'Saving...'
                : 'Publishing...'
              : editingId
              ? 'Save Project Changes'
              : 'Add Project to Our Work'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="lg:col-span-7 bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-3.5 mb-5">
          <div>
            <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
              Uploaded Our Work Projects ({dynamicPortfolio.length})
            </h2>
            <p className="text-[11px] text-ink-muted">
              New projects appear immediately at the top of the /portfolio page.
            </p>
          </div>
          <Link
            to="/portfolio"
            target="_blank"
            className="inline-flex items-center gap-1 text-xs font-heading font-bold text-brand-indigo hover:underline"
          >
            <span>View /portfolio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-10 flex justify-center">
            <div className="w-7 h-7 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : dynamicPortfolio.length === 0 ? (
          <div className="py-12 text-center space-y-2 border border-dashed border-border rounded-xl bg-ivory/60 px-4">
            <ImageIcon className="w-8 h-8 text-ink-muted/50 mx-auto" />
            <p className="font-heading text-sm font-bold text-ink">No custom work uploaded yet</p>
            <p className="text-xs text-ink-muted max-w-sm mx-auto">
              Upload real project photos on the left to showcase them live on the Our Work page.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {dynamicPortfolio.map((item) => (
              <div
                key={item._id}
                className="p-3.5 rounded-xl border border-border bg-ivory/50 hover:border-brand-indigo/40 flex flex-col sm:flex-row gap-3.5"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full sm:w-28 h-28 sm:h-20 rounded-lg object-cover border border-border shrink-0 bg-primary/5"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-heading font-bold uppercase tracking-wider">
                    <span className="px-2 py-0.5 rounded bg-brand-indigo/10 text-brand-indigo">
                      {item.categoryLabel}
                    </span>
                    <span className="text-ink-muted">{item.location}</span>
                  </div>
                  <h3 className="font-heading text-sm font-extrabold text-ink line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-muted line-clamp-2">{item.description}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-1.5">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === item._id}
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-heading font-bold bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{deletingId === item._id ? '...' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   4. MANAGE ENQUIRIES / QUOTATION LEADS PANEL
   ============================================================ */
const STATUS_STYLES = {
  new: 'bg-amber-100 text-amber-800 border-amber-300',
  contacted: 'bg-sky-100 text-sky-800 border-sky-300',
  quoted: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  closed: 'bg-emerald-100 text-emerald-800 border-emerald-300'
};

export function ManageEnquiriesPanel({
  token,
  enquiries,
  loading,
  onReload,
  showFeedback
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const counts = useMemo(() => {
    const c = { all: enquiries.length, new: 0, contacted: 0, quoted: 0, closed: 0 };
    enquiries.forEach((e) => {
      const s = e.status || 'new';
      if (c[s] !== undefined) c[s] += 1;
    });
    return c;
  }, [enquiries]);

  const filtered = useMemo(() => {
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && (item.status || 'new') !== statusFilter) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        (item.fullName || '').toLowerCase().includes(q) ||
        (item.mobile || '').toLowerCase().includes(q) ||
        (item.email || '').toLowerCase().includes(q) ||
        (item.companyName || '').toLowerCase().includes(q) ||
        (item.productService || '').toLowerCase().includes(q) ||
        (item.referenceId || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, searchQuery]);

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    try {
      await updateEnquiryStatusApi(id, nextStatus, token);
      showFeedback('success', `Enquiry status updated to "${nextStatus}".`);
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete enquiry from "${item.fullName}" (${item.referenceId})?`)) return;
    setDeletingId(item._id);
    try {
      await deleteEnquiryApi(item._id, token);
      showFeedback('success', `Deleted enquiry from ${item.fullName}.`);
      await onReload();
    } catch (err) {
      showFeedback('error', err.message || 'Failed to delete enquiry.');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-border shadow-editorial p-5 sm:p-6 space-y-5">
      {/* Header + Filter Pills + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="font-heading text-base sm:text-lg font-extrabold text-ink">
            Customer Enquiries &amp; Quotation Requests ({enquiries.length} Total)
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Every form submitted from Request a Quote, Contact Us, or any Service/Product page appears here automatically.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, phone, service, ref..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-xs bg-ivory border border-border text-ink focus:outline-none focus:border-brand-indigo"
          />
        </div>
      </div>

      {/* Status Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: `All (${counts.all})` },
          { id: 'new', label: `New (${counts.new})` },
          { id: 'contacted', label: `Contacted (${counts.contacted})` },
          { id: 'quoted', label: `Quoted (${counts.quoted})` },
          { id: 'closed', label: `Closed (${counts.closed})` }
        ].map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setStatusFilter(pill.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
              statusFilter === pill.id
                ? 'bg-gms-gradient text-white shadow-sm'
                : 'bg-ivory text-ink border border-border hover:border-brand-indigo'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* Enquiries List */}
      {loading ? (
        <div className="py-12 flex justify-center">
          <div className="w-7 h-7 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-12 text-center space-y-2 border border-dashed border-border rounded-xl bg-ivory/60 px-4">
          <Inbox className="w-8 h-8 text-ink-muted/50 mx-auto" />
          <p className="font-heading text-sm font-bold text-ink">
            {enquiries.length === 0
              ? 'No customer enquiries received yet'
              : 'No enquiries match your filter'}
          </p>
          <p className="text-xs text-ink-muted max-w-md mx-auto">
            When visitors fill out the Contact Us form or Request a Quote on any page, their details will appear here immediately.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item) => {
            const st = item.status || 'new';
            const cleanMobile = String(item.mobile || '').replace(/\D/g, '').slice(-10);
            const waUrl = `https://wa.me/91${cleanMobile}?text=${encodeURIComponent(
              `Hello ${item.fullName}, thank you for contacting Global Marketing Solutions (GMS) regarding "${item.productService}".`
            )}`;

            return (
              <div
                key={item._id}
                className="p-4 rounded-xl border border-border bg-ivory/60 hover:border-brand-indigo/40 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-sm sm:text-base font-extrabold text-ink">
                        {item.fullName}
                      </h3>
                      <span
                        className={`text-[10px] font-heading font-extrabold uppercase px-2 py-0.5 rounded border ${
                          STATUS_STYLES[st] || STATUS_STYLES.new
                        }`}
                      >
                        {st}
                      </span>
                      {item.referenceId && (
                        <span className="text-[10px] font-mono text-ink-muted bg-white px-2 py-0.5 rounded border border-border">
                          {item.referenceId}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1 font-semibold text-ink">
                        <PhoneCall className="w-3.5 h-3.5 text-brand-indigo" />
                        +91 {cleanMobile || item.mobile}
                      </span>
                      {item.email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-brand-indigo" />
                          {item.email}
                        </span>
                      )}
                      {item.companyName && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 text-brand-indigo" />
                          {item.companyName}
                        </span>
                      )}
                      {item.createdAt && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-ink-muted" />
                          {formatDate(item.createdAt)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={`tel:+91${cleanMobile || item.mobile}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-heading font-bold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20 hover:bg-brand-indigo/15"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>Call</span>
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-heading font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>
                    <select
                      disabled={updatingId === item._id}
                      value={st}
                      onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-heading font-bold bg-white border border-border text-ink focus:outline-none focus:border-brand-indigo"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      disabled={deletingId === item._id}
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-heading font-bold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Service & Requirement Details */}
                <div className="bg-white rounded-lg border border-border/80 p-3 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-heading font-extrabold text-brand-indigo">
                      Service / Product: {item.productService}
                    </span>
                    {item.sourcePage && (
                      <span className="text-ink-muted font-mono text-[10px]">
                        Page: {item.sourcePage}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-xs text-ink leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
