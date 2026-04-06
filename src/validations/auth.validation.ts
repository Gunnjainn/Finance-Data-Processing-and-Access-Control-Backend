import { z } from 'zod';
import { UserRole } from '../models/user.model';

export const registerSchema = z.object({
  body: z.object({
    name: z.string()
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name max 50 chars'),
    email: z.string()
      .email('Please provide a valid email format'),
    password: z.string()
      .min(6, 'Password must be at least 6 characters'),
    role: z.nativeEnum(UserRole).optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Valid email format required'),
    password: z.string().min(1, 'Password cannot be empty'),
  }),
});
