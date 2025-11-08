'use client';

import { useState, useEffect } from 'react';
import { BookingProgress } from '@/components/customer/BookingProgress';
import { ServiceSelectionForm } from '@/components/customer/ServiceSelectionForm';
import { useBooking } from '@/context/BookingContext';

export default function BookServicesPage() {
  const { state } = useBooking();
  const [isMounted, setIsMounted] = useState(false);

  // Prevent hydration mismatch by only rendering vehicle info after client-side mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Choose Your Services
        </h1>
        <p className="text-lg text-slate-600">
          {isMounted && state.vehicle.year ? (
            <>
              Select the services you need for your {state.vehicle.year} {state.vehicle.make}{' '}
              {state.vehicle.model}
            </>
          ) : (
            'Select the services you need for your vehicle'
          )}
        </p>
      </div>

      {/* Progress Indicator */}
      <BookingProgress currentStep={state.currentStep} />

      {/* Form */}
      <div className="mt-8">
        <ServiceSelectionForm />
      </div>
    </div>
  );
}
