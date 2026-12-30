import { Router } from 'express';
import { getStats } from '../controllers/adminController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/stats', protectAdmin, getStats);
export default router;
