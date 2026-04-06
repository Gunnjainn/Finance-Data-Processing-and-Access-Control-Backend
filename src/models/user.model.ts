import mongoose, { Document, Schema } from 'mongoose';

// Define the available roles and statuses
export enum UserRole {
  Viewer = 'viewer',
  Analyst = 'analyst',
  Admin = 'admin',
}

export enum UserStatus {
  Active = 'active',
  Inactive = 'inactive',
}

// Define the TypeScript interface for User document
export interface IUser extends Document {
  name: string;
  email: string;
  password: string; // Stores the hashed password
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

// Define the Mongoose Schema
const UserSchema: Schema<IUser> = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true, // Ensures email uniqueness in MongoDB index
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.Viewer,
    },
    status: {
      type: String,
      enum: Object.values(UserStatus),
      default: UserStatus.Active,
    },
  },
  {
    timestamps: true, // Automatically creates and manages 'createdAt' and 'updatedAt'
  }
);

// Create and export the model
export const User = mongoose.model<IUser>('User', UserSchema);
