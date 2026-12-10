import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import cookieParser from 'cookie-parser';

import { env, isDevelopment } from './config/env.js';
import { corsOptions } from './config/cors.js';
import { connectDB } from './config/database.js';

import { notFound, errorHandler } from './middleware/error.middleware.js';
import { swaggerSpec } from './docs/swagger.js';

import healthRoutes from './health/health.routes.js';
import serviceRoutes from './modules/services/service.routes.js';
import uploadRoutes from './modules/upload/upload.routes.js';

import blogRoutes from './modules/blogs/blog.routes.js';
import testimonialRoutes from './modules/testimonials/testimonial.routes.js';
import galleryRoutes from './modules/gallery/gallery.routes.js';
import contactRoutes from './modules/contact/contact.routes.js';
import adminRoutes from './modules/admin/admin.routes.js';

connectDB();

const app = express();

// Trust proxy for rate limiting behind reverse proxy
app.set('trust proxy', 1);

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: isDevelopment ? false : undefined,
}));

// CORS
app.use(cors(corsOptions));

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Cookie parsing
app.use(cookieParser());

// Logging
if (!env.nodeEnv || env.nodeEnv !== 'test') {
  app.use(morgan(isDevelopment ? 'dev' : 'combined'));
}

// Global rate limiting


// Health check (no rate limit)
app.use('/api', healthRoutes);

app.use('/api/admin', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});
// Admin routes with strict rate limiting
app.use('/api/admin', adminRoutes);

// API Routes with specific rate limits
app.use('/api/contact', contactRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/upload', uploadRoutes);

app.use('/api/blogs', blogRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/gallery', galleryRoutes);

// Swagger documentation
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Ohayo Institute API Docs',
}));

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;