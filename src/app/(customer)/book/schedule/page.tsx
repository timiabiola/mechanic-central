'use client';

import { BookingProgress } from '@/components/customer/BookingProgress';
import { ScheduleSelectionForm } from '@/components/customer/ScheduleSelectionForm';
import { useBooking } from '@/context/BookingContext';

export default function BookSchedulePage() {
  const { state } = useBooking();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Pick Your Time</h1>
        <p className="text-lg text-slate-600">
          {state.selectedServiceIds.length} service{state.selectedServiceIds.length !== 1 ? 's' : ''}{' '}
          selected for your {state.vehicle.year} {state.vehicle.make} {state.vehicle.model}
        </p>
      </div>

      {/* Progress Indicator */}
      <BookingProgress currentStep={state.currentStep} />

      {/* Form */}
      <div className="mt-8">
        <ScheduleSelectionForm />
      </div>
    </div>
  );
}
