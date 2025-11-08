// Centralized export for all mock data

export { MOCK_BOOKINGS } from './bookings';
export { MOCK_SERVICES } from './services';
export {
  VEHICLE_YEARS,
  VEHICLE_MAKES,
  MODELS_BY_MAKE,
  ENGINES_BY_MODEL,
  getEnginesForModel,
  getModelsForMake,
} from './vehicle-data';
export {
  generateMockAvailability,
  getAvailableSlotsForDate,
  getNextAvailableSlots,
  isSlotAvailable,
  getAvailableDates,
} from './availability';
