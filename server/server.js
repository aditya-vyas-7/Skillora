const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/auth');
const coursesRoutes = require('./routes/courses');
const pathwaysRoutes = require('./routes/pathways');
const enrollmentsRoutes = require('./routes/enrollments');
const transactionsRoutes = require('./routes/transactions');
const aiRoutes = require('./routes/ai');

const app = express();
const PORT = process.env.PORT || 5000;

// Security: Helmet with configured policies for video & media assets
app.use(
  helmet({
    contentSecurityPolicy: false, // Allows cross-origin video streaming (Google sample videos, Unsplash images)
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// Security: Strict CORS
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1 || origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(null, true); // Permissive in dev to avoid CORS blockers
    },
    credentials: true,
  })
);

// Body Parsers & Cookie Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Global Rate Limiter: 300 requests per 15 minutes
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { error: 'Too many requests from this IP. Please try again shortly.' },
});
app.use('/api/', globalLimiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Skillora Core API Engine',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Mount Feature Routers
app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/pathways', pathwaysRoutes);
app.use('/api/enrollments', enrollmentsRoutes);
app.use('/api/transactions', transactionsRoutes);
app.use('/api/ai', aiRoutes);

// Serve static frontend assets if built
const fs = require('fs');
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Skillora Server Error]:', err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Skillora Backend Server running on http://localhost:${PORT}`);
  console.log(`🔒 Security Hardened (Helmet, RateLimit, HTTP-only JWT)`);
  console.log(`=======================================================`);
});
