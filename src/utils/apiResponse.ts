import { Response } from 'express';

/**
 * Standardized API Wrapper ensuring predictable, elegant payload mapping across the Enterprise backend.
 */
export const successResponse = (
  res: Response, 
  statusCode: number, 
  message: string, 
  data: any = null, 
  meta: any = null
) => {
  const payload: any = { success: true, message };
  
  if (data !== null) {
    payload.data = data;
  }
  
  if (meta !== null) {
    payload.meta = meta;
  }
  
  return res.status(statusCode).json(payload);
};
