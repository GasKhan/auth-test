import { NextFunction, Request, Response } from 'express';
import { CustomError } from '../errors/custom-errors';

export const errorHandler = async (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Global error handler caught:', err);

  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof CustomError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  res.status(statusCode).json({ success: false, message });
};
