import { Router } from 'express';
import { getAuditLog, verifyAuditLogChain } from '../controllers/audit.controller.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

router.get('/log', requireAuth, requireAdmin, getAuditLog);
router.get('/verify', requireAuth, requireAdmin, verifyAuditLogChain);

export default router;
