import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

/**
 * Request verification middleware using Zod Schemas
 * Rejects faulty request structures actively falling into error.middleware
 */
export const validate = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // parseAsync inherently checks if shape perfectly fits definitions
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next(); // Shape OK
    } catch (error) {
      next(error); // Passes natively to errorHandler
    }
  };
};
