import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/common/errors/app.error';

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // log khi dev
  if (process.env.NODE_ENV !== 'production') {
    console.error('ERROR 💥', err);
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};
