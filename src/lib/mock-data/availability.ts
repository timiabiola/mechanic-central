import { TimeSlot } from '@/types/booking.types';

const TIME_SLOTS = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '13:00', // Lunch break 12:00-13:00
  '14:00',
  '15:00',
  '16:00',
];

export function generateMockAvailability(daysAhead: number = 14): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const today = new Date();

  for (let i = 1; i <= daysAhead; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    // Skip Sundays (day 0)
    if (date.getDay() === 0) continue;

    const dateStr = date.toISOString().split('T')[0];

    TIME_SLOTS.forEach((time) => {
      // Randomly mark ~30% of slots as unavailable (already booked)
      // But always keep at least some slots available each day
      const slotIndex = TIME_SLOTS.indexOf(time);
      const available = Math.random() > 0.25 || slotIndex % 3 === 0; // Ensure pattern of availability

      slots.push({
        date: dateStr,
        time,
        available,
      });
    });
  }

  return slots;
}

// Get available slots for a specific date
export function getAvailableSlotsForDate(date: string): TimeSlot[] {
  const allSlots = generateMockAvailability();
  return allSlots.filter((slot) => slot.date === date);
}

// Get next 5 available slots (for quick booking)
export function getNextAvailableSlots(count: number = 5): TimeSlot[] {
  const allSlots = generateMockAvailability();
  return allSlots.filter((slot) => slot.available).slice(0, count);
}

// Check if a specific slot is available
export function isSlotAvailable(date: string, time: string): boolean {
  const allSlots = generateMockAvailability();
  const slot = allSlots.find((s) => s.date === date && s.time === time);
  return slot?.available ?? false;
}

// Get all available dates (for calendar highlighting)
export function getAvailableDates(): string[] {
  const allSlots = generateMockAvailability();
  const datesWithSlots = new Set<string>();

  allSlots.forEach((slot) => {
    if (slot.available) {
      datesWithSlots.add(slot.date);
    }
  });

  return Array.from(datesWithSlots);
}
