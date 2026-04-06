import { z } from 'zod';
import { RecordType } from '../models/financialRecord.model';

// Regex to strictly enforce MongoDB ObjectId checks early in Zod
const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createRecordSchema = z.object({
  body: z.object({
    amount: z.number().positive('Amount must be greater than 0'),
    type: z.nativeEnum(RecordType),
    category: z.string().min(1, 'Category cannot be empty'),
    date: z.coerce.date().optional(), 
    notes: z.string().max(500, 'Notes cannot comfortably exceed 500 characters').optional(),
  }),
});

export const getRecordsSchema = z.object({
  query: z.object({
    page: z.coerce.number().min(1).optional(),
    limit: z.coerce.number().min(1).max(100).optional(),
    search: z.string().optional(),
    type: z.nativeEnum(RecordType).optional(),
    startDate: z.string().datetime().optional().or(z.date().optional()),
    endDate: z.string().datetime().optional().or(z.date().optional()),
  })
});

export const updateRecordSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid Record ID format strictly required by database'),
  }),
  body: z.object({
    amount: z.number().positive('Amount must be greater than 0').optional(),
    type: z.nativeEnum(RecordType).optional(),
    category: z.string().min(1).optional(),
    date: z.coerce.date().optional(),
    notes: z.string().max(500).optional(),
  }).refine(data => Object.keys(data).length > 0, {
    message: "At least one field inherently must be provided to update"
  })
});
