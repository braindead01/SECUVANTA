import { Router } from 'express';
import {
  getServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { serviceSchema } from '../validators/schemas.js';

const router = Router();
router.get('/', getServices);
router.post('/', protectAdmin, validate(serviceSchema), createService);
router.put('/:id', protectAdmin, validate(serviceSchema), updateService);
router.delete('/:id', protectAdmin, deleteService);
export default router;
