'use client';

import { useState, useEffect } from 'react';
import { Booking, BookingStatus, BookingFilters, DashboardStats } from '@/types/booking.types';
import { MockDataStore } from '@/lib/storage/mock-store';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    setLoading(true);
    const data = MockDataStore.getBookings();
    setBookings(data);
    setLoading(false);
  };

  const getBookingById = (id: string): Booking | undefined => {
    return bookings.find((b) => b.id === id);
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    MockDataStore.updateBooking(id, { status });
    loadBookings();
  };

  const addNotes = (id: string, notes: string) => {
    MockDataStore.updateBooking(id, { notes });
    loadBookings();
  };

  const deleteBooking = (id: string) => {
    MockDataStore.deleteBooking(id);
    loadBookings();
  };

  const filterBookings = (filters: BookingFilters): Booking[] => {
    let filtered = [...bookings];

    // Filter by status
    if (filters.status !== 'all') {
      filtered = filtered.filter((b) => b.status === filters.status);
    }

    // Filter by search term
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.bookingNumber.toLowerCase().includes(term) ||
          b.customer.name.toLowerCase().includes(term) ||
          b.customer.phone.includes(term) ||
          b.customer.email.toLowerCase().includes(term)
      );
    }

    // Filter by date range
    if (filters.dateRange) {
      filtered = filtered.filter((b) => {
        const bookingDate = new Date(b.scheduledDate);
        const start = new Date(filters.dateRange!.start);
        const end = new Date(filters.dateRange!.end);
        return bookingDate >= start && bookingDate <= end;
      });
    }

    return filtered;
  };

  const getUpcomingBookings = (days: number = 7): Booking[] => {
    const today = new Date();
    const future = new Date(today);
    future.setDate(future.getDate() + days);

    return bookings
      .filter((b) => {
        const bookingDate = new Date(b.scheduledDate);
        return bookingDate >= today && bookingDate <= future && b.status !== 'cancelled';
      })
      .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());
  };

  const getRecentBookings = (limit: number = 5): Booking[] => {
    return [...bookings]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  };

  const getDashboardStats = (): DashboardStats => {
    return MockDataStore.getDashboardStats();
  };

  return {
    bookings,
    loading,
    loadBookings,
    getBookingById,
    updateBookingStatus,
    addNotes,
    deleteBooking,
    filterBookings,
    getUpcomingBookings,
    getRecentBookings,
    getDashboardStats,
  };
}
