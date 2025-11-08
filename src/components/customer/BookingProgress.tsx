'use client';

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = [
  { number: 1, label: 'Vehicle' },
  { number: 2, label: 'Services' },
  { number: 3, label: 'Schedule' },
  { number: 4, label: 'Details' },
  { number: 5, label: 'Review' },
  { number: 6, label: 'Confirm' },
];

interface BookingProgressProps {
  currentStep: number;
}

export function BookingProgress({ currentStep }: BookingProgressProps) {
  return (
    <div className="w-full py-8">
      <div className="relative">
        {/* Progress bar background */}
        <div className="absolute top-5 left-0 w-full h-0.5 bg-slate-200" />

        {/* Progress bar fill */}
        <div
          className="absolute top-5 left-0 h-0.5 bg-blue-600 transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />

        {/* Steps */}
        <div className="relative flex justify-between">
          {STEPS.map((step) => {
            const isCompleted = currentStep > step.number;
            const isCurrent = currentStep === step.number;
            const isPending = currentStep < step.number;

            return (
              <div key={step.number} className="flex flex-col items-center">
                {/* Circle */}
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300',
                    {
                      'bg-blue-600 text-white': isCompleted || isCurrent,
                      'bg-white border-2 border-slate-200 text-slate-400': isPending,
                    }
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span>{step.number}</span>
                  )}
                </div>

                {/* Label */}
                <span
                  className={cn(
                    'mt-2 text-xs font-medium transition-all duration-300',
                    {
                      'text-blue-600': isCompleted || isCurrent,
                      'text-slate-400': isPending,
                    }
                  )}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
