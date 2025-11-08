import { Service, Vehicle, PriceBreakdown, PriceModifier, Address } from '@/types/booking.types';

/**
 * Calculate the price breakdown for a booking
 * This is a simplified mock calculator - in production would use the OpenAI pricing matrix
 */
export function calculatePriceBreakdown(
  services: Service[],
  vehicle: Partial<Vehicle>,
  isUrgent: boolean,
  address?: Partial<Address>
): PriceBreakdown {
  const servicePricing = services.map((service) => {
    let subtotal = service.basePrice;
    const modifiers: PriceModifier[] = [];

    // Vehicle age modifier (older vehicles may need more care)
    if (vehicle.year && vehicle.year < 2010) {
      const modifier = 15;
      modifiers.push({
        reason: 'Older vehicle (pre-2010)',
        amount: modifier,
      });
      subtotal += modifier;
    }

    // Engine size modifier
    if (vehicle.engine) {
      if (vehicle.engine.includes('V8')) {
        const modifier = 25;
        modifiers.push({
          reason: 'V8 engine',
          amount: modifier,
        });
        subtotal += modifier;
      } else if (vehicle.engine.includes('V6')) {
        const modifier = 15;
        modifiers.push({
          reason: 'V6 engine',
          amount: modifier,
        });
        subtotal += modifier;
      }
    }

    // Luxury brand modifier
    const luxuryBrands = ['BMW', 'Mercedes-Benz', 'Audi', 'Lexus', 'Cadillac', 'Tesla'];
    if (vehicle.make && luxuryBrands.includes(vehicle.make)) {
      const modifier = 30;
      modifiers.push({
        reason: `Luxury brand (${vehicle.make})`,
        amount: modifier,
      });
      subtotal += modifier;
    }

    // Service-specific modifiers
    if (service.category === 'repair' && service.basePrice > 150) {
      // Premium parts for expensive repairs
      const modifier = 25;
      modifiers.push({
        reason: 'Premium parts',
        amount: modifier,
      });
      subtotal += modifier;
    }

    return {
      serviceId: service.id,
      serviceName: service.name,
      basePrice: service.basePrice,
      modifiers,
      subtotal,
    };
  });

  // Calculate subtotal from services
  const servicesSubtotal = servicePricing.reduce((sum, s) => sum + s.subtotal, 0);

  // Travel fee based on county
  let travelFee = 0;
  if (address?.county) {
    // No fee for Dallas and Tarrant counties (core service area)
    const noFeeCounties = ['Dallas', 'Tarrant'];
    if (!noFeeCounties.includes(address.county)) {
      // Extended service area counties
      const extendedAreaCounties = ['Collin', 'Denton', 'Rockwall'];
      if (extendedAreaCounties.includes(address.county)) {
        travelFee = 15;
      } else {
        // Outside core area
        travelFee = 30;
      }
    }
  }

  // Urgent service fee
  const urgentFee = isUrgent ? 50 : 0;

  // Calculate total
  const total = servicesSubtotal + travelFee + urgentFee;

  // Calculate estimated duration
  const totalMinutes = services.reduce((sum, s) => sum + s.estimatedDuration, 0);
  const estimatedDuration = formatDuration(totalMinutes);

  return {
    services: servicePricing,
    travelFee,
    urgentFee,
    subtotal: servicesSubtotal,
    total,
    estimatedDuration,
  };
}

/**
 * Format duration in minutes to human-readable string
 */
function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} minutes`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  }

  if (hours === 0) {
    return `${remainingMinutes} minutes`;
  }

  // Return a range for better UX
  const maxHours = hours + 1;
  return `${hours}-${maxHours} hours`;
}

/**
 * Generate a unique booking number
 */
export function generateBookingNumber(): string {
  const year = new Date().getFullYear();
  const timestamp = Date.now().toString().slice(-6);
  return `MC-${year}-${timestamp}`;
}

/**
 * Calculate revenue from completed bookings
 */
export function calculateRevenue(bookings: { status: string; priceBreakdown: PriceBreakdown }[]): number {
  return bookings
    .filter((b) => b.status === 'completed')
    .reduce((sum, b) => sum + b.priceBreakdown.total, 0);
}

/**
 * Calculate average booking value
 */
export function calculateAverageBookingValue(
  bookings: { priceBreakdown: PriceBreakdown }[]
): number {
  if (bookings.length === 0) return 0;

  const total = bookings.reduce((sum, b) => sum + b.priceBreakdown.total, 0);
  return total / bookings.length;
}
