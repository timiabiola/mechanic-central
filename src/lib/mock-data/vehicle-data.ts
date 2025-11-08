// Vehicle data for dropdowns

export const VEHICLE_YEARS = Array.from(
  { length: 30 },
  (_, i) => new Date().getFullYear() - i
);

export const VEHICLE_MAKES = [
  'Acura',
  'Audi',
  'BMW',
  'Buick',
  'Cadillac',
  'Chevrolet',
  'Chrysler',
  'Dodge',
  'Ford',
  'GMC',
  'Honda',
  'Hyundai',
  'Infiniti',
  'Jeep',
  'Kia',
  'Lexus',
  'Lincoln',
  'Mazda',
  'Mercedes-Benz',
  'Nissan',
  'Ram',
  'Subaru',
  'Tesla',
  'Toyota',
  'Volkswagen',
  'Volvo',
];

export const MODELS_BY_MAKE: Record<string, string[]> = {
  Honda: ['Accord', 'Civic', 'CR-V', 'Pilot', 'Odyssey', 'Ridgeline', 'HR-V', 'Passport'],
  Toyota: ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Tacoma', 'Tundra', 'Sienna', '4Runner', 'Prius'],
  Ford: ['F-150', 'Mustang', 'Explorer', 'Escape', 'Edge', 'Ranger', 'Bronco', 'Expedition'],
  Chevrolet: ['Silverado', 'Equinox', 'Malibu', 'Traverse', 'Tahoe', 'Colorado', 'Suburban', 'Camaro'],
  Nissan: ['Altima', 'Sentra', 'Rogue', 'Pathfinder', 'Frontier', 'Titan', 'Murano', 'Kicks'],
  BMW: ['3 Series', '5 Series', '7 Series', 'X3', 'X5', 'X7', 'M3', 'M5'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLE', 'GLC', 'GLB', 'A-Class'],
  Audi: ['A4', 'A6', 'A8', 'Q5', 'Q7', 'Q3', 'e-tron'],
  Dodge: ['Charger', 'Challenger', 'Durango', 'Ram 1500', 'Grand Caravan'],
  Jeep: ['Wrangler', 'Grand Cherokee', 'Cherokee', 'Compass', 'Gladiator', 'Renegade'],
  Ram: ['1500', '2500', '3500', 'ProMaster'],
  GMC: ['Sierra', 'Terrain', 'Acadia', 'Yukon', 'Canyon'],
  Subaru: ['Outback', 'Forester', 'Crosstrek', 'Impreza', 'Legacy', 'Ascent'],
  Tesla: ['Model 3', 'Model Y', 'Model S', 'Model X'],
  Mazda: ['Mazda3', 'Mazda6', 'CX-5', 'CX-9', 'CX-30', 'MX-5 Miata'],
  Hyundai: ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Palisade', 'Kona'],
  Kia: ['Forte', 'Optima', 'Sorento', 'Sportage', 'Telluride', 'Soul'],
  Volkswagen: ['Jetta', 'Passat', 'Tiguan', 'Atlas', 'Golf', 'ID.4'],
  Volvo: ['S60', 'S90', 'XC60', 'XC90', 'XC40'],
  Lexus: ['ES', 'IS', 'RX', 'NX', 'GX', 'LX'],
  Acura: ['TLX', 'MDX', 'RDX', 'ILX', 'NSX'],
  Lincoln: ['Navigator', 'Aviator', 'Corsair', 'Nautilus'],
  Buick: ['Encore', 'Envision', 'Enclave'],
  Cadillac: ['Escalade', 'XT5', 'XT6', 'CT5'],
  Chrysler: ['Pacifica', '300'],
  Infiniti: ['Q50', 'Q60', 'QX50', 'QX60', 'QX80'],
};

export const ENGINES_BY_MODEL: Record<string, string[]> = {
  // Honda
  Civic: ['1.5L Turbo I4', '2.0L I4', '2.0L Turbo I4 (Si/Type R)'],
  Accord: ['1.5L Turbo I4', '2.0L Turbo I4'],
  'CR-V': ['1.5L Turbo I4', '2.0L Hybrid I4'],
  Pilot: ['3.5L V6'],
  Odyssey: ['3.5L V6'],
  Ridgeline: ['3.5L V6'],

  // Toyota
  Camry: ['2.5L I4', '3.5L V6', '2.5L Hybrid I4'],
  Corolla: ['1.8L I4', '2.0L I4'],
  'RAV4': ['2.5L I4', '2.5L Hybrid I4'],
  Highlander: ['3.5L V6', '2.5L Hybrid I4'],
  Tacoma: ['2.7L I4', '3.5L V6'],
  Tundra: ['5.7L V8', '3.5L Twin-Turbo V6'],

  // Ford
  'F-150': ['2.7L EcoBoost V6', '3.5L EcoBoost V6', '5.0L V8', '3.5L PowerBoost Hybrid'],
  Mustang: ['2.3L EcoBoost I4', '5.0L V8', '5.2L Supercharged V8 (GT500)'],
  Explorer: ['2.3L EcoBoost I4', '3.0L EcoBoost V6', '3.3L Hybrid V6'],
  Escape: ['1.5L EcoBoost I4', '2.0L EcoBoost I4', '2.5L Hybrid I4'],

  // Chevrolet
  Silverado: ['2.7L Turbo I4', '5.3L V8', '6.2L V8', '3.0L Duramax Diesel'],
  Equinox: ['1.5L Turbo I4', '2.0L Turbo I4'],
  Malibu: ['1.5L Turbo I4'],

  // Default for any model not specified
  'default': ['2.0L I4', '2.5L I4', '3.0L V6', '3.5L V6'],
};

// Helper to get engines for a model
export function getEnginesForModel(model: string): string[] {
  return ENGINES_BY_MODEL[model] || ENGINES_BY_MODEL['default'];
}

// Helper to get models for a make
export function getModelsForMake(make: string): string[] {
  return MODELS_BY_MAKE[make] || [];
}
