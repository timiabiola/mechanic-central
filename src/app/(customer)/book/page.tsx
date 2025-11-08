'use client';

import { BookingProgress } from '@/components/customer/BookingProgress';
import { VehicleSelectionForm } from '@/components/customer/VehicleSelectionForm';
import { useBooking } from '@/context/BookingContext';

export default function BookVehiclePage() {
  const { state } = useBooking();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Book Your Service
        </h1>
        <p className="text-lg text-slate-600">
          Complete your booking in just a few simple steps
        </p>
      </div>

      {/* Progress Indicator */}
      <BookingProgress currentStep={state.currentStep} />

      {/* Form */}
      <div className="mt-8">
        <VehicleSelectionForm />
      </div>
    </div>
  );
}
