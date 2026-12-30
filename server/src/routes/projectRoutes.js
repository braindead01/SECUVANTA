import { Router } from 'express';
import {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { projectSchema } from '../validators/schemas.js';

const router = Router();
router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', protectAdmin, validate(projectSchema), createProject);
router.put('/:id', protectAdmin, validate(projectSchema), updateProject);
router.delete('/:id', protectAdmin, deleteProject);
export default router;
