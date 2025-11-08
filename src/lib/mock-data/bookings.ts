import { Booking } from '@/types/booking.types';
import { MOCK_SERVICES } from './services';

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'booking-001',
    bookingNumber: 'MC-2025-001',
    status: 'confirmed',
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      phone: '(214) 555-0123',
      address: {
        street: '123 Oak Street',
        city: 'Dallas',
        state: 'TX',
        zip: '75201',
        county: 'Dallas',
      },
    },
    vehicle: {
      year: 2019,
      make: 'Honda',
      model: 'Civic',
      engine: '2.0L I4',
      mileage: 45000,
    },
    services: [MOCK_SERVICES[0], MOCK_SERVICES[1]], // Oil Change + Brake Inspection
    scheduledDate: '2025-01-15',
    scheduledTime: '10:00',
    priceBreakdown: {
      services: [
        {
          serviceId: 'service-001',
          serviceName: 'Oil Change',
          basePrice: 75,
          modifiers: [],
          subtotal: 75,
        },
        {
          serviceId: 'service-002',
          serviceName: 'Brake Inspection',
          basePrice: 50,
          modifiers: [],
          subtotal: 50,
        },
      ],
      travelFee: 0,
      urgentFee: 0,
      subtotal: 125,
      total: 125,
      estimatedDuration: '1-1.5 hours',
    },
    isUrgent: false,
    createdAt: '2025-01-05T14:30:00Z',
    updatedAt: '2025-01-05T15:00:00Z',
  },
  {
    id: 'booking-002',
    bookingNumber: 'MC-2025-002',
    status: 'pending',
    customer: {
      name: 'Michael Chen',
      email: 'michael.chen@example.com',
      phone: '(972) 555-0456',
      address: {
        street: '456 Maple Drive',
        city: 'Fort Worth',
        state: 'TX',
        zip: '76102',
        county: 'Tarrant',
      },
    },
    vehicle: {
      year: 2021,
      make: 'Toyota',
      model: 'RAV4',
      engine: '2.5L I4',
      mileage: 28000,
    },
    services: [MOCK_SERVICES[4]], // Battery Replacement
    scheduledDate: '2025-01-18',
    scheduledTime: '14:00',
    priceBreakdown: {
      services: [
        {
          serviceId: 'service-005',
          serviceName: 'Battery Replacement',
          basePrice: 150,
          modifiers: [{ reason: 'Premium battery', amount: 25 }],
          subtotal: 175,
        },
      ],
      travelFee: 15,
      urgentFee: 0,
      subtotal: 175,
      total: 190,
      estimatedDuration: '30-45 minutes',
    },
    notes: 'Battery died this morning, need replacement soon',
    isUrgent: false,
    createdAt: '2025-01-08T09:15:00Z',
    updatedAt: '2025-01-08T09:15:00Z',
  },
];
