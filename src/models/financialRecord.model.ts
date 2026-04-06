import mongoose, { Document, Schema } from 'mongoose';

export enum RecordType {
  Income = 'income',
  Expense = 'expense',
}

// Define the TypeScript interface for the FinancialRecord document
export interface IFinancialRecord extends Document {
  userId: mongoose.Types.ObjectId;
  amount: number;
  type: RecordType;
  category: string;
  date: Date;
  notes?: string;
  isDeleted: boolean; // Protects data against hard wipes
  createdAt: Date;
  updatedAt: Date;
}

const FinancialRecordSchema: Schema<IFinancialRecord> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User', // Reference to the User model
      required: [true, 'User ID is required to map the financial record'],
      index: true, // Index for faster queries when filtering by user
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    type: {
      type: String,
      enum: Object.values(RecordType),
      required: [true, 'Record type (income or expense) is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Date of the record is required'],
      default: Date.now, // Defaults to current date if not provided
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true, // Speeds up queries omitting deleted items
    }
  },
  {
    timestamps: true, // Automatically creates and manages 'createdAt' and 'updatedAt'
  }
);

export const FinancialRecord = mongoose.model<IFinancialRecord>(
  'FinancialRecord',
  FinancialRecordSchema
);
