import crypto from 'crypto';
import Admin from '../models/Admin.js';

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const getSecret = () => process.env.ADMIN_SECRET || 'gms-admin-secret-key-2026';

export const generateAdminToken = (admin) => {
  const payload = Buffer.from(
    JSON.stringify({
      id: admin._id.toString(),
      username: admin.username,
      role: admin.role || 'admin',
      tv: admin.tokenVersion || 0,
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS
    })
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', getSecret())
    .update(payload)
    .digest('base64url');

  return `${payload}.${signature}`;
};

export const verifyAdminToken = (token) => {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }

  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expectedSignature = crypto
    .createHmac('sha256', getSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSignature);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || Date.now() > decoded.exp) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
};

export const requireAdminAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    const decoded = verifyAdminToken(token);
    if (!decoded || !decoded.id) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized or session expired. Please log in again.'
      });
    }

    const admin = await Admin.findById(decoded.id);
    if (!admin || (admin.tokenVersion || 0) !== (decoded.tv || 0)) {
      return res.status(401).json({
        success: false,
        message: 'Session invalidated. Please sign in again.'
      });
    }

    req.admin = {
      id: admin._id.toString(),
      username: admin.username,
      name: admin.name,
      role: admin.role
    };
    next();
  } catch (err) {
    console.error('[Auth Middleware Error]', err.message);
    return res.status(401).json({
      success: false,
      message: 'Authentication failed.'
    });
  }
};
