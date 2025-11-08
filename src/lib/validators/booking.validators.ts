import { z } from 'zod';

// Vehicle selection schema
export const vehicleSchema = z.object({
  year: z
    .number()
    .min(1990, 'Year must be 1990 or later')
    .max(new Date().getFullYear() + 1, 'Invalid year'),
  make: z.string().min(1, 'Please select a make'),
  model: z.string().min(1, 'Please select a model'),
  engine: z.string().min(1, 'Please select an engine'),
  mileage: z.number().optional(),
});

// Service selection schema
export const serviceSelectionSchema = z.object({
  serviceIds: z
    .array(z.string())
    .min(1, 'Please select at least one service')
    .max(10, 'Maximum 10 services per booking'),
});

// Schedule selection schema
export const scheduleSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format'),
  isUrgent: z.boolean().default(false),
});

// Address schema
export const addressSchema = z.object({
  street: z.string().min(5, 'Please enter a complete street address'),
  city: z.string().min(2, 'Please enter a city'),
  state: z
    .string()
    .length(2, 'Please use 2-letter state code (e.g., TX)')
    .regex(/^[A-Z]{2}$/, 'State must be 2 uppercase letters'),
  zip: z
    .string()
    .regex(/^\d{5}$/, 'ZIP code must be 5 digits')
    .length(5, 'ZIP code must be 5 digits'),
  county: z.string().min(2, 'Please enter a county'),
});

// Customer information schema
export const customerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(
      /^\(\d{3}\) \d{3}-\d{4}$/,
      'Phone must be in format: (XXX) XXX-XXXX'
    ),
  address: addressSchema,
  notes: z.string().max(500, 'Notes cannot exceed 500 characters').optional(),
});

// Complete booking schema (all steps combined)
export const fullBookingSchema = z.object({
  vehicle: vehicleSchema,
  serviceIds: z.array(z.string()).min(1),
  schedule: scheduleSchema,
  customer: customerSchema,
});

// Service creation/update schema (for admin)
export const serviceFormSchema = z.object({
  name: z
    .string()
    .min(3, 'Service name must be at least 3 characters')
    .max(100, 'Service name is too long'),
  description: z
    .string()
    .min(10, 'Please provide a detailed description (at least 10 characters)')
    .max(500, 'Description is too long'),
  category: z.enum(['maintenance', 'repair', 'diagnostic', 'inspection']),
  basePrice: z
    .number()
    .min(0, 'Price cannot be negative')
    .max(10000, 'Price seems too high'),
  estimatedDuration: z
    .number()
    .min(5, 'Duration must be at least 5 minutes')
    .max(480, 'Duration cannot exceed 8 hours'),
  isActive: z.boolean().default(true),
});

// Admin login schema
export const adminLoginSchema = z.object({
  password: z.string().min(1, 'Password is required'),
});

// Booking status update schema
export const bookingStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'in-progress', 'completed', 'cancelled']),
  notes: z.string().optional(),
});

// Helper type exports
export type VehicleFormData = z.infer<typeof vehicleSchema>;
export type ServiceSelectionFormData = z.infer<typeof serviceSelectionSchema>;
export type ScheduleFormData = z.infer<typeof scheduleSchema>;
export type CustomerFormData = z.infer<typeof customerSchema>;
export type ServiceFormData = z.infer<typeof serviceFormSchema>;
export type AdminLoginFormData = z.infer<typeof adminLoginSchema>;
export type BookingStatusFormData = z.infer<typeof bookingStatusSchema>;
