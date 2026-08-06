import { Router } from 'express';
import { analyzePhishingController } from '../controllers/phishing.controller.js';
import { validate } from '../middleware/validate.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { phishingAnalyzeSchema } from '../schemas/phishing.schema.js';

const router = Router();

router.post('/analyze', requireAuth, validate(phishingAnalyzeSchema), analyzePhishingController);

export default router;
