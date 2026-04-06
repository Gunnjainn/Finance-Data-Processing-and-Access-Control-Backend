import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types/auth'; // Context aware req object
import { getDashboardTotalsService } from '../services/dashboard.service';
import { successResponse } from '../utils/apiResponse';

/**
 * @desc    Fetch aggregated summary of financials
 * @route   GET /api/dashboard/summary
 */
export const getDashboardSummary = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dashboardData = await getDashboardTotalsService(req.user!.id);
    
    successResponse(res, 200, 'Dashboard fetched successfully', dashboardData);
  } catch (error) {
    next(error);
  }
};
