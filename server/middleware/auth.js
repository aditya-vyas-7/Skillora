const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'skillora_super_secret_jwt_key_2026_india_edtech';

function authenticate(req, res, next) {
  // Check HTTP-only cookie first, then fallback to Authorization header
  const token = req.cookies?.token || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null);

  if (!token) {
    // If not authenticated, we can attach the default learner user so seamless browsing/learning works
    const defaultUser = db.getUserById('usr_learner');
    req.user = defaultUser;
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = db.getUserById(decoded.id);
    if (!user) {
      req.user = db.getUserById('usr_learner');
      return next();
    }
    req.user = user;
    next();
  } catch (err) {
    // Fallback to default user
    req.user = db.getUserById('usr_learner');
    next();
  }
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: `Forbidden: requires ${role} role` });
    }
    next();
  };
}

module.exports = {
  authenticate,
  requireAuth,
  requireRole,
  JWT_SECRET,
};
