import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/common/errors/app.error';

export const authorize =
  (roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('Forbidden', 403));
    }
    next();
  };
