import { Request, Response } from 'express';
import jwt, {SignOptions} from 'jsonwebtoken';
import User from '@/models/user.model';
import { env } from '@/config/env';
import { AppError } from '@/common/errors/app.error';
import { catchAsync } from '@/common/utils/catchAsync';

/* Register */
export const register = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new AppError('Email already exists', 400);
  }

  const user = await User.create({ name, email, password });

  res.status(201).json({
    success: true,
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

/* Login */
export const login = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions['expiresIn'] }
  );

  res.json({
    success: true,
    data: { accessToken }
  });
});

/* Get current user */
export const getMe = catchAsync(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.userId).select('-password');

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json({
    success: true,
    data: user
  });
});
