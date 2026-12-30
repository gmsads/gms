import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import blogRoutes from './routes/blogRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import productRoutes from './routes/productRoutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import Blog from './models/Blog.js';
import Admin, { hashPassword } from './models/Admin.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Database (real data only — no dummy blog seeding)
connectDB().then(async () => {
  try {
    const blogCount = await Blog.countDocuments();
    console.log(`[Database Ready] Blog collection has ${blogCount} real post(s) in MongoDB.`);

    // Ensure at least one initial admin account exists in MongoDB
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const initUsername = (process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
      const initPassword = process.env.ADMIN_PASSWORD || 'gmsadmin@2026';
      await Admin.create({
        username: initUsername,
        name: 'Primary Administrator',
        passwordHash: hashPassword(initPassword),
        role: 'superadmin',
        createdBy: 'system'
      });
      console.log(`[Admin Bootstrap] Created initial superadmin account '${initUsername}' in MongoDB.`);
    } else {
      console.log(`[Admin Ready] Admin collection has ${adminCount} account(s) in MongoDB.`);
    }
  } catch (err) {
    console.warn('[Database Status Warning]', err.message);
  }
});

// Middlewares
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check & Root Info
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Global Marketing Solutions (GMS) Backend API',
    database: 'MongoDB Atlas',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/products', productRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/enquiries', enquiryRoutes);

// 404 Not Found Handler for unmatched /api/* routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.originalUrl} not found on this server`
  });
});

// Server-level HTTP 301 Permanent Redirects for old GMS-Main-main & legacy .html URLs
const LEGACY_301_MAP = {
  '/services/atl': '/products/atl',
  '/service/atl': '/products/atl',
  '/services/btl': '/products/btl',
  '/service/btl': '/products/btl',
  '/services/digital': '/products/digital',
  '/service/digital': '/products/digital',
  '/services/webdev': '/products/web',
  '/service/webdev': '/products/web',
  '/services/designing': '/products/design',
  '/service/designing': '/products/design',
  '/services/printing': '/products/printing',
  '/service/printing': '/products/printing',
  '/about': '/about-us',
  '/contact': '/contact-us',
  '/clientele': '/testimonials',
  '/our-work': '/portfolio',
  '/profile.html': '/about-us',
  '/products-services.html': '/products',
  '/photos.html': '/portfolio',
  '/gallery.html': '/portfolio',
  '/testimonial.html': '/testimonials',
  '/enquiry.html': '/contact-us',
  '/privacy.html': '/privacy',
  '/privacy-policy': '/privacy',
  '/terms.html': '/terms',
  '/terms-and-conditions': '/terms',
  '/products/logo-design-services': '/products/logo-designing-service'
};

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();

  // Enforce canonical non-www host via HTTP 301 (preserves path & query string)
  const host = (req.headers.host || '').toLowerCase();
  if (host === 'www.globalmarketingsolutions.in') {
    return res.redirect(301, `https://globalmarketingsolutions.in${req.originalUrl}`);
  }

  const qsIndex = req.originalUrl.indexOf('?');
  const qs = qsIndex !== -1 ? req.originalUrl.slice(qsIndex) : '';
  const normalizedPath = req.path.length > 1 ? req.path.replace(/\/+$/, '').toLowerCase() : '/';
  const target = LEGACY_301_MAP[normalizedPath];
  if (target) {
    return res.redirect(301, `${target}${qs}`);
  }

  // Enforce canonical no-trailing-slash URLs via HTTP 301 (e.g. /services/ -> /services)
  if (req.path.length > 1 && req.path.endsWith('/')) {
    const cleanPath = req.path.replace(/\/+$/, '');
    return res.redirect(301, `${cleanPath}${qs}`);
  }
  next();
});

// Known SPA route prefixes (unknown URLs return genuine HTTP 404 instead of Soft 404)
const KNOWN_SPA_PATTERNS = [
  /^\/$/,
  /^\/about-us\/?$/i,
  /^\/products(\/[^/]+)?\/?$/i,
  /^\/services\/?$/i,
  /^\/portfolio\/?$/i,
  /^\/testimonials\/?$/i,
  /^\/blog(\/[^/]+)?\/?$/i,
  /^\/contact-us\/?$/i,
  /^\/privacy\/?$/i,
  /^\/terms\/?$/i,
  /^\/admin(\/blogs)?\/?$/i
];

// Serve built React Frontend on the same domain for local & Hostinger Full-Stack MERN
function resolveFrontendDistPath() {
  const candidates = [
    process.env.FRONTEND_DIST_PATH,
    path.resolve(__dirname, '../frontend/dist'),
    path.resolve(__dirname, 'frontend/dist'),
    path.resolve(__dirname, 'dist'),
    path.resolve(process.cwd(), '../frontend/dist'),
    path.resolve(process.cwd(), 'frontend/dist'),
    path.resolve(process.cwd(), 'dist')
  ].filter(Boolean);

  // Also walk up from both __dirname and process.cwd() to locate Hostinger's public_html
  for (const startDir of [__dirname, process.cwd()]) {
    let dir = path.resolve(startDir);
    for (let i = 0; i < 6; i++) {
      candidates.push(path.join(dir, 'public_html'));
      candidates.push(path.join(dir, 'frontend', 'dist'));
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }

  return (
    candidates.find((p) => fs.existsSync(path.join(p, 'index.html'))) ||
    path.resolve(__dirname, '../frontend/dist')
  );
}

const frontendDistPath = resolveFrontendDistPath();

if (fs.existsSync(path.join(frontendDistPath, 'index.html'))) {
  console.log(`[Frontend Ready] Serving React frontend from ${frontendDistPath}`);
  app.use(express.static(frontendDistPath, { redirect: false }));

  // SPA fallback: serve pre-rendered route HTML (200), known SPA routes (200), or genuine HTTP 404 for unknown URLs
  app.get('*', (req, res) => {
    const cleanRel = req.path.replace(/^\/+|\/+$/g, '');
    if (cleanRel && !cleanRel.includes('..')) {
      const prerenderedFile = path.join(frontendDistPath, cleanRel, 'index.html');
      if (fs.existsSync(prerenderedFile)) {
        return res.status(200).sendFile(prerenderedFile);
      }
    }

    const isKnown = KNOWN_SPA_PATTERNS.some((rx) => rx.test(req.path));
    if (!isKnown) {
      return res.status(404).sendFile(path.join(frontendDistPath, 'index.html'));
    }
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
} else {
  console.log(`[Backend Only] frontend/dist not found at ${frontendDistPath}`);
  app.get('/', (req, res) => {
    res.json({
      message: 'Global Marketing Solutions (GMS) MERN Backend is running',
      endpoints: {
        health: '/api/health',
        adminLogin: '/api/admin/login',
        adminUsers: '/api/admin/users',
        changePassword: '/api/admin/change-password',
        upload: '/api/upload',
        blogs: '/api/blogs',
        blogBySlug: '/api/blogs/:slug',
        categories: '/api/blogs/meta/categories'
      }
    });
  });

  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: `Endpoint ${req.originalUrl} not found on this server`
    });
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});


app.listen(PORT, '0.0.0.0', () => {
  console.log('=======================================================');
  console.log(`GMS Backend Server running on port ${PORT}`);
  console.log(`Health API: /api/health`);
  console.log(`Blog API: /api/blogs`);
  console.log(`Admin API: /api/admin`);
  console.log(`Upload API: /api/upload`);
  console.log('=======================================================');
});
