import { Request, Response, NextFunction } from 'express';
import { ZodError, ZodIssue } from 'zod';

/**
 * Global Error Handling Middleware
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';

  // 1. Zod Input Validation Error Intercept
  if (err instanceof ZodError) {
    statusCode = 400;
    message = 'Data Validation Failed';
    const errors = err.issues.map((e: ZodIssue) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    res.status(statusCode).json({ success: false, message, errors });
    return;
  }

  // 2. Mongoose Invalid ObjectId Error (Cast Error)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 400;
    message = 'Invalid ID format provided';
  }

  // 3. Mongoose Schema Validation Error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val: any) => val.message)
      .join(', ');
  }

  // 4. Mongoose Duplicate Key (Unique Constraint, eg. duplicate email)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate field value entered for '${field}'`;
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};
