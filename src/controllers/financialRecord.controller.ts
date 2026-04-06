import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types/auth'; // Injects typed req.user
import * as RecordService from '../services/financialRecord.service';
import { RecordType } from '../models/financialRecord.model';
import { successResponse } from '../utils/apiResponse';

export const createRecord = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Input validation is now strictly and securely handled by Zod Middleware!
    const { amount, type, category, date, notes } = req.body;

    const newRecord = await RecordService.createRecordService(req.user!.id, {
      amount, type, category, date, notes
    });

    successResponse(res, 201, 'Record successfully created', newRecord);
  } catch (error) {
    next(error); 
  }
};

export const getRecords = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const filters: RecordService.RecordFilters = {
      type: req.query.type as RecordType,
      search: req.query.search as string,
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string,
      page: req.query.page ? parseInt(req.query.page as string, 10) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string, 10) : undefined,
    };

    const { records, meta } = await RecordService.getRecordsService(req.user!.id, filters);
    
    successResponse(res, 200, 'Records fetched successfully', records, meta);
  } catch (error) {
    next(error);
  }
};

export const updateRecord = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const recordId = req.params.id;
    const updatedRecord = await RecordService.updateRecordService(req.user!.id, recordId, req.body);

    if (!updatedRecord) {
      res.status(404).json({ success: false, message: 'Record not found or you are lacking authorization to update it' });
      return;
    }

    successResponse(res, 200, 'Record successfully updated', updatedRecord);
  } catch (error) {
    next(error);
  }
};

export const deleteRecord = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const recordId = req.params.id;
    const isDeleted = await RecordService.deleteRecordService(req.user!.id, recordId);

    if (!isDeleted) {
      res.status(404).json({ success: false, message: 'Record not found or you are lacking authorization to delete it' });
      return;
    }

    successResponse(res, 200, 'Record successfully deleted (soft delete)');
  } catch (error) {
    next(error);
  }
};
