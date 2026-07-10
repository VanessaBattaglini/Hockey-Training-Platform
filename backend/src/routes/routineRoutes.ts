import { Router, Request, Response } from 'express';
import { verifyToken } from '../middleware/auth';
import {
  getRoutines,
  getRoutine,
  createRoutine,
  updateRoutine,
  deleteRoutine,
  useRoutine,
  cloneRoutine,
} from '../controllers/routineController';
import { IAuthRequest } from '../types';

const router = Router();

// All routes require authentication
router.use(verifyToken);

// GET routes (accessible by all authenticated users)
router.get('/', (req: Request & IAuthRequest, res: Response) => getRoutines(req, res));
router.get('/:id', (req: Request & IAuthRequest, res: Response) => getRoutine(req, res));

// POST/PATCH/DELETE routes (for coaches and admins)
router.post('/', (req: Request & IAuthRequest, res: Response) => createRoutine(req, res));
router.patch('/:id', (req: Request & IAuthRequest, res: Response) => updateRoutine(req, res));
router.delete('/:id', (req: Request & IAuthRequest, res: Response) => deleteRoutine(req, res));

// Special actions
router.post('/:id/use', (req: Request & IAuthRequest, res: Response) => useRoutine(req, res));
router.post('/:id/clone', (req: Request & IAuthRequest, res: Response) => cloneRoutine(req, res));

export default router;
