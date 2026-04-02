import mongoose, { Schema, Document } from 'mongoose';

export interface FoodDetails {
  foodType: 'veg' | 'non-veg' | 'mixed';
  items: string[];
  quantity: number;
  quantityUnit: string;
  preparationStatus: 'raw' | 'cooked' | 'packaged';
  expiryDate?: Date;
  specialInstructions?: string;
}

export interface ClothesDetails {
  clothesType: string[];
  condition: 'new' | 'like-new' | 'good' | 'fair';
  sizes: string[];
  quantity: number;
  seasonal?: string;
  specialInstructions?: string;
}

export interface MoneyDetails {
  amount: number;
  paymentMethod: 'credit_card' | 'debit_card' | 'upi' | 'bank_transfer';
  purpose?: string;
  isRecurring: boolean;
  recurringFrequency?: 'monthly' | 'quarterly' | 'yearly';
}

export interface IDonation extends Document {
  donationType: 'food' | 'clothes' | 'money';
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorAddress?: string;
  donorCity?: string;
  donorPincode?: string;
  message?: string;
  anonymous: boolean;
  foodDetails?: FoodDetails;
  clothesDetails?: ClothesDetails;
  moneyDetails?: MoneyDetails;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  reviewedAt?: Date;
  reviewedBy?: string;
  createdAt: Date;
}

const foodDetailsSchema = new Schema<FoodDetails>({
  foodType: {
    type: String,
    enum: ['veg', 'non-veg', 'mixed'],
    required: true,
  },
  items: {
    type: [String],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  quantityUnit: {
    type: String,
    required: true,
  },
  preparationStatus: {
    type: String,
    enum: ['raw', 'cooked', 'packaged'],
    required: true,
  },
  expiryDate: Date,
  specialInstructions: String,
});

const clothesDetailsSchema = new Schema<ClothesDetails>({
  clothesType: {
    type: [String],
    required: true,
  },
  condition: {
    type: String,
    enum: ['new', 'like-new', 'good', 'fair'],
    required: true,
  },
  sizes: {
    type: [String],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  seasonal: String,
  specialInstructions: String,
});

const moneyDetailsSchema = new Schema<MoneyDetails>({
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  paymentMethod: {
    type: String,
    enum: ['credit_card', 'debit_card', 'upi', 'bank_transfer'],
    required: true,
  },
  purpose: String,
  isRecurring: {
    type: Boolean,
    default: false,
  },
  recurringFrequency: {
    type: String,
    enum: ['monthly', 'quarterly', 'yearly'],
  },
});

const donationSchema = new Schema<IDonation>(
  {
    donationType: {
      type: String,
      enum: ['food', 'clothes', 'money'],
      required: true,
    },
    donorName: {
      type: String,
      required: true,
    },
    donorEmail: {
      type: String,
      required: true,
    },
    donorPhone: {
      type: String,
      required: true,
    },
    donorAddress: String,
    donorCity: String,
    donorPincode: String,
    message: String,
    anonymous: {
      type: Boolean,
      default: false,
    },
    foodDetails: foodDetailsSchema,
    clothesDetails: clothesDetailsSchema,
    moneyDetails: moneyDetailsSchema,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    adminNote: String,
    reviewedAt: Date,
    reviewedBy: String,
  },
  { timestamps: true }
);

export const Donation = mongoose.models.Donation || mongoose.model<IDonation>('Donation', donationSchema);

export interface IAdmin extends Document {
  email: string;
  password: string;
  createdAt: Date;
}

const adminSchema = new Schema<IAdmin>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Admin = mongoose.models.Admin || mongoose.model<IAdmin>('Admin', adminSchema);
