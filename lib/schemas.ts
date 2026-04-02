import { z } from 'zod';

// Common donor fields
const baseDonorSchema = z.object({
  donorName: z.string().min(2, 'Name must be at least 2 characters'),
  donorEmail: z.string().email('Invalid email address'),
  donorPhone: z.string().min(10, 'Phone must be at least 10 digits'),
  donorAddress: z.string().optional(),
  donorCity: z.string().optional(),
  donorPincode: z.string().optional(),
  message: z.string().optional(),
  anonymous: z.boolean().default(false),
});

// Food Donation
export const foodDonationSchema = z.object({
  donationType: z.literal('food'),
  ...baseDonorSchema.shape,
  foodDetails: z.object({
    foodType: z.enum(['veg', 'non-veg', 'mixed']),
    items: z.array(z.string()).min(1, 'At least one food item required'),
    quantity: z.number().positive('Quantity must be greater than 0'),
    quantityUnit: z.string().min(1, 'Unit is required'),
    preparationStatus: z.enum(['raw', 'cooked', 'packaged']),
    expiryDate: z.coerce.date().optional(),
    specialInstructions: z.string().optional(),
  }),
});

export type FoodDonation = z.infer<typeof foodDonationSchema>;

// Clothes Donation
export const clothesDonationSchema = z.object({
  donationType: z.literal('clothes'),
  ...baseDonorSchema.shape,
  clothesDetails: z.object({
    clothesType: z.array(z.string()).min(1, 'At least one clothing type required'),
    condition: z.enum(['new', 'like-new', 'good', 'fair']),
    sizes: z.array(z.string()).min(1, 'At least one size required'),
    quantity: z.number().positive('Quantity must be greater than 0'),
    seasonal: z.string().optional(),
    specialInstructions: z.string().optional(),
  }),
});

export type ClothesDonation = z.infer<typeof clothesDonationSchema>;

// Money Donation
export const moneyDonationSchema = z.object({
  donationType: z.literal('money'),
  ...baseDonorSchema.shape,
  moneyDetails: z.object({
    amount: z.number().positive('Amount must be greater than 0'),
    paymentMethod: z.enum(['credit_card', 'debit_card', 'upi', 'bank_transfer']),
    purpose: z.string().optional(),
    isRecurring: z.boolean().default(false),
    recurringFrequency: z.enum(['monthly', 'quarterly', 'yearly']).optional(),
  }),
});

export type MoneyDonation = z.infer<typeof moneyDonationSchema>;

// Discriminated union for all donation types
export const donationSchema = z.discriminatedUnion('donationType', [
  foodDonationSchema,
  clothesDonationSchema,
  moneyDonationSchema,
]);

export type Donation = z.infer<typeof donationSchema>;

export const adminLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type AdminLogin = z.infer<typeof adminLoginSchema>;

export const adminRegisterSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type AdminRegister = z.infer<typeof adminRegisterSchema>;

export const donationStatusUpdateSchema = z.object({
  status: z.enum(['approved', 'rejected']),
  adminNote: z.string().optional(),
});

export type DonationStatusUpdate = z.infer<typeof donationStatusUpdateSchema>;
