import { Router, Request, Response } from 'express';
import { registerUser, loginUser } from '../controllers/auth.controller';
import { protect, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { registerSchema, loginSchema } from '../validations/auth.validation';
import { UserRole } from '../models/user.model'; // Import strictly typed enums

const router = Router();

// Public Routes
router.post('/register', validate(registerSchema), registerUser);
router.post('/login', validate(loginSchema), loginUser);

// --- RBAC Example Usage ---
// Example 1: Route restricted to strictly Admin
router.get(
  '/admin-only',
  protect, // Evaluates JWT and sets req.user
  authorize(UserRole.Admin), // Block if req.user.role != admin
  (req: Request, res: Response) => {
    res.json({ success: true, message: 'Admin granted access' });
  }
);

// Example 2: Route accessible to Admins and Analysts (Not viewers)
router.get(
  '/reports',
  protect, // Evaluates JWT and sets req.user
  authorize(UserRole.Admin, UserRole.Analyst), // Block if viewer
  (req: Request, res: Response) => {
    res.json({ success: true, message: 'Analyst/Admin granted access to reports' });
  }
);

export default router;
