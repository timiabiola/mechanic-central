'use client';

import { BookingProgress } from '@/components/customer/BookingProgress';
import { BookingReview } from '@/components/customer/BookingReview';
import { useBooking } from '@/context/BookingContext';

export default function BookReviewPage() {
  const { state } = useBooking();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Review Your Booking</h1>
        <p className="text-lg text-slate-600">
          Please review all details before confirming your service appointment
        </p>
      </div>

      {/* Progress Indicator */}
      <BookingProgress currentStep={state.currentStep} />

      {/* Review */}
      <div className="mt-8">
        <BookingReview />
      </div>
    </div>
  );
}
