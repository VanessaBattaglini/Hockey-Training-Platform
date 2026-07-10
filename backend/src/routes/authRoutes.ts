import { Router, Request, Response } from 'express';
import { registerUser, loginUser, getCurrentUser } from '../controllers/authController';
import { verifyToken } from '../middleware/auth';
import { IAuthRequest } from '../types';

const router = Router();

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/me', verifyToken, (req: Request & IAuthRequest, res: Response) =>
  getCurrentUser(req, res)
);

export default router;
