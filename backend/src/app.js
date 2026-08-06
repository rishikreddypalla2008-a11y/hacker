import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';

// Route Imports
import authRoutes from './routes/auth.routes.js';
import redactionRoutes from './routes/redaction.routes.js';
import phishingRoutes from './routes/phishing.routes.js';
import anomalyRoutes from './routes/anomaly.routes.js';
import auditRoutes from './routes/audit.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();

// Security & Middleware
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes Mapping
app.use('/api/auth', authRoutes);
app.use('/api/redaction', redactionRoutes);
app.use('/api/phishing', phishingRoutes);
app.use('/api/anomaly', anomalyRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/admin', adminRoutes);

// Central Error Handler
app.use(errorHandler);

export default app;
