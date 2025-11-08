import { Booking, Service, DashboardStats } from '@/types/booking.types';
import { MOCK_BOOKINGS, MOCK_SERVICES } from '@/lib/mock-data';

const STORAGE_KEYS = {
  BOOKINGS: 'mechanic-central-bookings',
  SERVICES: 'mechanic-central-services',
  INITIALIZED: 'mechanic-central-initialized',
  ADMIN_AUTH: 'mechanic-central-admin-auth',
} as const;

export class MockDataStore {
  /**
   * Initialize the mock data store with default data
   * Only runs once on first load
   */
  static initialize(): void {
    if (typeof window === 'undefined') return;

    const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);

    if (!isInitialized) {
      // First time - seed with mock data
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(MOCK_BOOKINGS));
      localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(MOCK_SERVICES));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      console.log('✅ Mock data store initialized with seed data');
    }
  }

  /**
   * Get all bookings from storage
   */
  static getBookings(): Booking[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return data ? JSON.parse(data) : [];
  }

  /**
   * Get a single booking by ID
   */
  static getBookingById(id: string): Booking | undefined {
    return this.getBookings().find((b) => b.id === id);
  }

  /**
   * Get a booking by booking number
   */
  static getBookingByNumber(bookingNumber: string): Booking | undefined {
    return this.getBookings().find((b) => b.bookingNumber === bookingNumber);
  }

  /**
   * Add a new booking
   */
  static addBooking(booking: Booking): void {
    const bookings = this.getBookings();
    bookings.push(booking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }

  /**
   * Update an existing booking
   */
  static updateBooking(id: string, updates: Partial<Booking>): void {
    const bookings = this.getBookings();
    const index = bookings.findIndex((b) => b.id === id);

    if (index !== -1) {
      bookings[index] = {
        ...bookings[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    }
  }

  /**
   * Delete a booking
   */
  static deleteBooking(id: string): void {
    const bookings = this.getBookings();
    const filtered = bookings.filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(filtered));
  }

  /**
   * Get all services from storage
   */
  static getServices(): Service[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.SERVICES);
    return data ? JSON.parse(data) : [];
  }

  /**
   * Get active services only
   */
  static getActiveServices(): Service[] {
    return this.getServices().filter((s) => s.isActive);
  }

  /**
   * Get a single service by ID
   */
  static getServiceById(id: string): Service | undefined {
    return this.getServices().find((s) => s.id === id);
  }

  /**
   * Add a new service
   */
  static addService(service: Service): void {
    const services = this.getServices();
    services.push(service);
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  }

  /**
   * Update an existing service
   */
  static updateService(id: string, updates: Partial<Service>): void {
    const services = this.getServices();
    const index = services.findIndex((s) => s.id === id);

    if (index !== -1) {
      services[index] = {
        ...services[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
    }
  }

  /**
   * Delete a service
   */
  static deleteService(id: string): void {
    const services = this.getServices();
    const filtered = services.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(filtered));
  }

  /**
   * Calculate dashboard statistics
   */
  static getDashboardStats(): DashboardStats {
    const bookings = this.getBookings();

    const stats: DashboardStats = {
      totalBookings: bookings.length,
      pendingBookings: bookings.filter((b) => b.status === 'pending').length,
      confirmedBookings: bookings.filter((b) => b.status === 'confirmed').length,
      completedBookings: bookings.filter((b) => b.status === 'completed').length,
      cancelledBookings: bookings.filter((b) => b.status === 'cancelled').length,
      totalRevenue: bookings
        .filter((b) => b.status === 'completed')
        .reduce((sum, b) => sum + b.priceBreakdown.total, 0),
      averageBookingValue:
        bookings.length > 0
          ? bookings.reduce((sum, b) => sum + b.priceBreakdown.total, 0) / bookings.length
          : 0,
    };

    return stats;
  }

  /**
   * Check admin authentication
   */
  static isAdminAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
  }

  /**
   * Set admin authentication
   */
  static setAdminAuthenticated(isAuth: boolean): void {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, isAuth ? 'true' : 'false');
  }

  /**
   * Admin logout
   */
  static logoutAdmin(): void {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
  }

  /**
   * Reset all data to original mock data (for demo purposes)
   */
  static resetToDefaults(): void {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(MOCK_BOOKINGS));
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(MOCK_SERVICES));
    console.log('✅ Data reset to defaults');
  }

  /**
   * Clear all data
   */
  static clearAll(): void {
    localStorage.removeItem(STORAGE_KEYS.BOOKINGS);
    localStorage.removeItem(STORAGE_KEYS.SERVICES);
    localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
    localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
    console.log('✅ All data cleared');
  }
}
