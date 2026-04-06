import { Request } from 'express';
import { IUser } from '../models/user.model';

// We extend the base Express Request interface to explicitly safely type the user object.
export interface AuthRequest extends Request {
  user?: IUser;
}
