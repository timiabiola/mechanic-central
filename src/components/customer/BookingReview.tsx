'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useBooking } from '@/context/BookingContext';
import { MockDataStore } from '@/lib/storage/mock-store';
import { calculatePriceBreakdown } from '@/lib/pricing/calculator';
import {
  ArrowLeft,
  Car,
  Wrench,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export function BookingReview() {
  const router = useRouter();
  const { state, getSelectedServices, submitBooking, resetBooking } = useBooking();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if missing required data
  useEffect(() => {
    if (!state.vehicle.year || !state.vehicle.make || !state.vehicle.model) {
      router.push('/book');
    } else if (state.selectedServiceIds.length === 0) {
      router.push('/book/services');
    } else if (!state.schedule.date || !state.schedule.time) {
      router.push('/book/schedule');
    } else if (!state.customer.name || !state.customer.email || !state.customer.phone) {
      router.push('/book/details');
    }
  }, [state, router]);

  // Don't render if we're missing data (prevents errors while redirecting)
  if (
    !state.schedule.date ||
    !state.schedule.time ||
    !state.vehicle.year ||
    state.selectedServiceIds.length === 0 ||
    !state.customer.name
  ) {
    return null;
  }

  const services = getSelectedServices();
  const priceBreakdown = calculatePriceBreakdown(
    services,
    state.vehicle,
    state.schedule.isUrgent,
    state.customer.address
  );

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      const booking = await submitBooking();
      resetBooking();
      router.push(`/book/confirmation/${booking.id}`);
    } catch (error) {
      console.error('Failed to submit booking:', error);
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    router.push('/book/details');
  };

  const handleEdit = (step: number) => {
    if (step === 1) router.push('/book');
    if (step === 2) router.push('/book/services');
    if (step === 3) router.push('/book/schedule');
    if (step === 4) router.push('/book/details');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Vehicle Details */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Car className="h-5 w-5 text-blue-600" />
              Vehicle
            </CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={() => handleEdit(1)}>
            Edit
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold text-slate-900">
            {state.vehicle.year} {state.vehicle.make} {state.vehicle.model}
          </p>
          <p className="text-sm text-slate-600 mt-1">{state.vehicle.engine}</p>
          {state.vehicle.mileage && (
            <p className="text-sm text-slate-500 mt-1">
              {state.vehicle.mileage.toLocaleString()} miles
            </p>
          )}
        </CardContent>
      </Card>

      {/* Services */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-blue-600" />
              Services
            </CardTitle>
            <CardDescription>{services.length} service(s) selected</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => handleEdit(2)}>
            Edit
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex items-start justify-between p-3 bg-slate-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-slate-900">{service.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{service.description}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className="font-semibold text-slate-900">${service.basePrice}</p>
                  <p className="text-xs text-slate-500">{service.estimatedDuration} min</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Schedule */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Schedule
            </CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={() => handleEdit(3)}>
            Edit
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm text-slate-600">Date</p>
              <p className="font-semibold text-slate-900">
                {format(new Date(state.schedule.date), 'EEEE, MMMM d, yyyy')}
              </p>
            </div>
            <Separator orientation="vertical" className="h-12" />
            <div>
              <p className="text-sm text-slate-600">Time</p>
              <p className="font-semibold text-slate-900">{state.schedule.time}</p>
            </div>
            {state.schedule.isUrgent && (
              <>
                <Separator orientation="vertical" className="h-12" />
                <div>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Urgent Service
                  </Badge>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Customer Details */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-blue-600" />
              Contact Information
            </CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={() => handleEdit(4)}>
            Edit
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <User className="h-4 w-4 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-600">Name</p>
                <p className="font-medium text-slate-900">{state.customer.name}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-slate-400 mt-0.5" />
              <div>
                <p className="text-xs text-slate-600">Phone</p>
                <p className="font-medium text-slate-900">{state.customer.phone}</p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="h-4 w-4 text-slate-400 mt-0.5" />
            <div>
              <p className="text-xs text-slate-600">Email</p>
              <p className="font-medium text-slate-900">{state.customer.email}</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
            <div>
              <p className="text-xs text-slate-600 mb-1">Service Address</p>
              <p className="font-medium text-slate-900">{state.customer.address?.street}</p>
              <p className="text-sm text-slate-700">
                {state.customer.address?.city}, {state.customer.address?.state}{' '}
                {state.customer.address?.zip}
              </p>
              <p className="text-sm text-slate-500">{state.customer.address?.county} County</p>
            </div>
          </div>

          {state.customer.notes && (
            <>
              <Separator />
              <div>
                <p className="text-xs text-slate-600 mb-1">Additional Notes</p>
                <p className="text-sm text-slate-700">{state.customer.notes}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Price Breakdown */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-blue-600" />
            Price Breakdown
          </CardTitle>
          <CardDescription>Estimated duration: {priceBreakdown.estimatedDuration}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Services */}
          {priceBreakdown.services.map((service) => (
            <div key={service.serviceId} className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-slate-900">{service.serviceName}</p>
                  <p className="text-sm text-slate-600">Base price: ${service.basePrice}</p>
                </div>
                <p className="font-semibold text-slate-900">${service.subtotal}</p>
              </div>
              {service.modifiers.length > 0 && (
                <div className="ml-4 space-y-1">
                  {service.modifiers.map((mod, idx) => (
                    <div key={idx} className="flex justify-between text-sm text-slate-600">
                      <span>+ {mod.reason}</span>
                      <span>${mod.amount}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Separator />

          {/* Fees */}
          <div className="space-y-2">
            {priceBreakdown.travelFee > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Travel Fee ({state.customer.address?.county} County)</span>
                <span className="font-medium text-slate-900">${priceBreakdown.travelFee}</span>
              </div>
            )}
            {priceBreakdown.urgentFee > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Urgent Service Fee</span>
                <span className="font-medium text-slate-900">${priceBreakdown.urgentFee}</span>
              </div>
            )}
          </div>

          <Separator />

          {/* Total */}
          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-semibold text-slate-900">Total</span>
            <span className="text-2xl font-bold text-blue-600">${priceBreakdown.total}</span>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 inline text-blue-600 mr-2" />
              This is an estimate. Final price may vary based on additional parts or services
              needed.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={handleBack} disabled={isSubmitting} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={handleSubmit} disabled={isSubmitting} size="lg" className="gap-2">
          {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
          <CheckCircle2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
