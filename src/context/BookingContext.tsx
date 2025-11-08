'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Service, Vehicle, Customer, Booking, BookingFormState } from '@/types/booking.types';
import { MockDataStore } from '@/lib/storage/mock-store';
import { calculatePriceBreakdown, generateBookingNumber } from '@/lib/pricing/calculator';

interface BookingContextValue {
  state: BookingFormState;
  updateVehicle: (vehicle: Partial<Vehicle>) => void;
  updateServices: (serviceIds: string[]) => void;
  updateSchedule: (schedule: { date: string; time: string; isUrgent: boolean }) => void;
  updateCustomer: (customer: Partial<Customer>) => void;
  setStep: (step: number) => void;
  submitBooking: () => Promise<Booking>;
  resetBooking: () => void;
  getSelectedServices: () => Service[];
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

const INITIAL_STATE: BookingFormState = {
  vehicle: {},
  selectedServiceIds: [],
  schedule: {
    date: '',
    time: '',
    isUrgent: false,
  },
  customer: {},
  currentStep: 1,
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingFormState>(() => {
    // Load from localStorage on mount (client-side only)
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('booking-draft');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (error) {
          console.error('Failed to parse booking draft:', error);
        }
      }
    }
    return INITIAL_STATE;
  });

  // Persist to localStorage whenever state changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('booking-draft', JSON.stringify(state));
    }
  }, [state]);

  const updateVehicle = (vehicle: Partial<Vehicle>) => {
    setState((prev) => ({
      ...prev,
      vehicle: { ...prev.vehicle, ...vehicle },
    }));
  };

  const updateServices = (serviceIds: string[]) => {
    setState((prev) => ({
      ...prev,
      selectedServiceIds: serviceIds,
    }));
  };

  const updateSchedule = (schedule: { date: string; time: string; isUrgent: boolean }) => {
    setState((prev) => ({
      ...prev,
      schedule,
    }));
  };

  const updateCustomer = (customer: Partial<Customer>) => {
    setState((prev) => ({
      ...prev,
      customer: { ...prev.customer, ...customer },
    }));
  };

  const setStep = (step: number) => {
    setState((prev) => ({
      ...prev,
      currentStep: step,
    }));
  };

  const getSelectedServices = (): Service[] => {
    const allServices = MockDataStore.getServices();
    return state.selectedServiceIds
      .map((id) => allServices.find((s) => s.id === id))
      .filter((s): s is Service => s !== undefined);
  };

  const submitBooking = async (): Promise<Booking> => {
    const services = getSelectedServices();

    const booking: Booking = {
      id: `booking-${Date.now()}`,
      bookingNumber: generateBookingNumber(),
      status: 'pending',
      customer: state.customer as Customer,
      vehicle: state.vehicle as Vehicle,
      services,
      scheduledDate: state.schedule.date,
      scheduledTime: state.schedule.time,
      priceBreakdown: calculatePriceBreakdown(
        services,
        state.vehicle,
        state.schedule.isUrgent,
        state.customer.address
      ),
      notes: state.customer.notes,
      isUrgent: state.schedule.isUrgent,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Save to mock data store
    MockDataStore.addBooking(booking);

    return booking;
  };

  const resetBooking = () => {
    setState(INITIAL_STATE);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('booking-draft');
    }
  };

  const value: BookingContextValue = {
    state,
    updateVehicle,
    updateServices,
    updateSchedule,
    updateCustomer,
    setStep,
    submitBooking,
    resetBooking,
    getSelectedServices,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
}
