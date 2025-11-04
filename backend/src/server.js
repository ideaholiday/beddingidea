import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { healthcheck as dbHealthcheck } from './db/index.js';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { ensureCsrfCookie, requireCsrf } from './middleware/csrf.js';

import authRouter from './routes/auth.js';
import pmsRouter from './routes/pms.js';
import partnersRouter from './routes/partners.js';
import agentsRouter from './routes/agents.js';
import adminRouter from './routes/admin.js';
import reviewsRouter from './routes/reviews.js';
import notificationsRouter from './routes/notifications.js';
import paymentsRouter from './routes/payments.js';
import supportRouter from './routes/support.js';
import documentsRouter from './routes/documents.js';
import analyticsRouter from './routes/analytics.js';
import galleryRouter from './routes/gallery.js';
import propertiesRouter from './routes/properties.js';
import roomTypesRouter from './routes/roomTypes.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

// Health check endpoint (no rate limiting)
app.get('/health', async (req, res) => {
  try {
    const dbOk = await dbHealthcheck();
    res.json({ status: 'ok', service: 'idea-holiday-backend', db: dbOk ? 'ok' : 'degraded' });
  } catch {
    res.json({ status: 'ok', service: 'idea-holiday-backend', db: 'unavailable' });
  }
});

// Basic rate limiting (global, but more lenient for development and skip auth endpoints)
const limiter = rateLimit({ 
  windowMs: 15 * 60 * 1000, 
  max: process.env.NODE_ENV === 'production' ? 100 : 1000, // Higher limit in dev
  skip: (req) => {
    // Skip rate limiting for health checks and auth endpoints
    return req.path === '/health' || req.path.startsWith('/api/auth');
  }
});
app.use(limiter);

// CSRF: issue token cookie and enforce for unsafe methods
app.use(ensureCsrfCookie);
app.use(requireCsrf);

app.use('/api/auth', authRouter);
app.use('/api/pms', pmsRouter);
app.use('/api/partners', partnersRouter);
app.use('/api/agents', agentsRouter);
app.use('/api/admin', adminRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/support', supportRouter);
app.use('/api/documents', documentsRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/properties', propertiesRouter);
app.use('/api/room-types', roomTypesRouter);

// Global error handler to prevent crashes on async errors
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('[error]', err);
  const status = err.statusCode || 500;
  let message = err.message || 'Server error';
  
  // Provide helpful messages for common errors
  if (err.code === 'DB_CONNECTION_ERROR' || err.code === 'ECONNREFUSED') {
    message = 'Database connection failed. Please ensure PostgreSQL is running and accessible.';
  } else if (status === 500 && !err.statusCode) {
    message = 'Internal server error';
  }
  
  res.status(status).json({ error: message });
});

const PORT = env.port;
app.listen(PORT, () => {
  console.log(`[startup] idea-holiday-backend listening on :${PORT}`);
});


