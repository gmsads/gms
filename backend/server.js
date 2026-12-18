import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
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

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/products', productRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/enquiries', enquiryRoutes);

// 404 Not Found Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.originalUrl} not found on this server`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` GMS Backend Server running on http://localhost:${PORT}`);
  console.log(` Blog API available at http://localhost:${PORT}/api/blogs`);
  console.log(` Admin API available at http://localhost:${PORT}/api/admin`);
  console.log(` Upload API available at http://localhost:${PORT}/api/upload`);
  console.log(`=======================================================`);
});
