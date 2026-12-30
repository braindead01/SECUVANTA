import { Router } from 'express';
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
  deleteInquiry,
} from '../controllers/inquiryController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { inquirySchema, inquiryStatusSchema } from '../validators/schemas.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();
router.post('/', contactLimiter, validate(inquirySchema), createInquiry);
router.get('/', protectAdmin, getInquiries);
router.patch('/:id/status', protectAdmin, validate(inquiryStatusSchema), updateInquiryStatus);
router.delete('/:id', protectAdmin, deleteInquiry);
export default router;
