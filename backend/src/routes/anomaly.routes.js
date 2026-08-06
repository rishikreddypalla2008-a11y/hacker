import { Router } from 'express';
import { getAnomalySummary } from '../controllers/anomaly.controller.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

router.get('/summary', requireAuth, requireAdmin, getAnomalySummary);

export default router;
