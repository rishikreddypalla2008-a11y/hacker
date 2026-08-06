import { Router } from 'express';
import { scanRedaction } from '../controllers/redaction.controller.js';
import { validate } from '../middleware/validate.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { redactionScanSchema } from '../schemas/redaction.schema.js';

const router = Router();

router.post('/scan', requireAuth, validate(redactionScanSchema), scanRedaction);

export default router;
