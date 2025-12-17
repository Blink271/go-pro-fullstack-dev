import { Router } from 'express';
import { register, login, getMe } from '@/controllers/user.controller';
import { authenticate } from '@/middlewares/auth/auth.middleware';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);

export default router;