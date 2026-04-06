import { FinancialRecord, IFinancialRecord, RecordType } from '../models/financialRecord.model';

export interface RecordFilters {
  type?: RecordType;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: number;     // Pagination
  limit?: number;    // Pagination
}

export const createRecordService = async (
  userId: string,
  recordData: Partial<IFinancialRecord>
): Promise<IFinancialRecord> => {
  const record = await FinancialRecord.create({ ...recordData, userId });
  return record;
};

export const getRecordsService = async (
  userId: string,
  filters: RecordFilters
) => {
  // Always restrict logically deleted elements visually
  const query: any = { userId, isDeleted: false };

  if (filters.type) {
    query.type = filters.type;
  }
  
  // Implements broad global search mapping to either category OR notes
  if (filters.search) {
    query.$or = [
      { category: { $regex: filters.search, $options: 'i' } },
      { notes: { $regex: filters.search, $options: 'i' } }
    ];
  }

  if (filters.startDate || filters.endDate) {
    query.date = {};
    if (filters.startDate) query.date.$gte = new Date(filters.startDate);
    if (filters.endDate) query.date.$lte = new Date(filters.endDate);
  }

  // Calculate Pagination Variables
  const page = filters.page || 1;
  const limit = filters.limit || 10;
  const skip = (page - 1) * limit;

  // Resolve paginated items and total counts natively parallelized
  const [records, total] = await Promise.all([
    FinancialRecord.find(query).sort({ date: -1 }).skip(skip).limit(limit),
    FinancialRecord.countDocuments(query)
  ]);

  return {
    records,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const updateRecordService = async (
  userId: string,
  recordId: string,
  updateData: Partial<IFinancialRecord>
): Promise<IFinancialRecord | null> => {
  const record = await FinancialRecord.findOneAndUpdate(
    { _id: recordId, userId, isDeleted: false }, // Enforce omitting deleted
    updateData,
    { new: true, runValidators: true } // Return updated doc, maintain schemas
  );
  return record;
};

/**
 * Perform a Soft Deletion
 */
export const deleteRecordService = async (
  userId: string,
  recordId: string
): Promise<boolean> => {
  // Update flag instead of destructive wipes
  const result = await FinancialRecord.findOneAndUpdate(
    { _id: recordId, userId, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
  return !!result;
};
