import { Router } from 'express';
import { getAdminStats } from '../controllers/admin.controller.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

router.get('/stats', requireAuth, requireAdmin, getAdminStats);

export default router;
