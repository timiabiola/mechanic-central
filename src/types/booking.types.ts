// Core booking and service types for Mechanic Central MVP

export type BookingStatus =
  | 'pending'      // New booking, awaiting admin review
  | 'confirmed'    // Admin confirmed
  | 'in-progress'  // Service started
  | 'completed'    // Service finished
  | 'cancelled';   // Cancelled by customer or admin

export type ServiceCategory =
  | 'maintenance'
  | 'repair'
  | 'diagnostic'
  | 'inspection';

export interface Vehicle {
  year: number;
  make: string;
  model: string;
  engine: string;
  vin?: string;
  mileage?: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  basePrice: number;
  estimatedDuration: number; // in minutes
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  county: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: Address;
  notes?: string;
}

export interface TimeSlot {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (24-hour)
  available: boolean;
}

export interface PriceModifier {
  reason: string;
  amount: number;
}

export interface ServicePricing {
  serviceId: string;
  serviceName: string;
  basePrice: number;
  modifiers: PriceModifier[];
  subtotal: number;
}

export interface PriceBreakdown {
  services: ServicePricing[];
  travelFee: number;
  urgentFee: number;
  subtotal: number;
  total: number;
  estimatedDuration: string;
}

export interface Booking {
  id: string;
  bookingNumber: string; // e.g., "MC-2025-001"
  status: BookingStatus;
  customer: Customer;
  vehicle: Vehicle;
  services: Service[];
  scheduledDate: string; // ISO date
  scheduledTime: string; // HH:MM
  priceBreakdown: PriceBreakdown;
  notes?: string;
  isUrgent: boolean;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

// Form state types for booking flow
export interface BookingFormState {
  vehicle: Partial<Vehicle>;
  selectedServiceIds: string[];
  schedule: {
    date: string;
    time: string;
    isUrgent: boolean;
  };
  customer: Partial<Customer>;
  currentStep: number;
}

// Admin filter types
export interface BookingFilters {
  status: BookingStatus | 'all';
  searchTerm: string;
  dateRange: {
    start: string;
    end: string;
  } | null;
}

// Stats for dashboard
export interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  averageBookingValue: number;
}
