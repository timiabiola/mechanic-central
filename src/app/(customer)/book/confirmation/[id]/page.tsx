'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { MockDataStore } from '@/lib/storage/mock-store';
import { Booking } from '@/types/booking.types';
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Mail,
  Phone,
  Home,
  RefreshCw,
  Wrench,
  AlertCircle,
  Sparkles,
  Bell,
} from 'lucide-react';

export default function BookingConfirmationPage() {
  const params = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const bookingId = params.id as string;
    const foundBooking = MockDataStore.getBookingById(bookingId);
    setBooking(foundBooking || null);
  }, [params.id]);

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="h-6 w-6" />
              Booking Not Found
            </CardTitle>
            <CardDescription>We couldn't find the booking you're looking for.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button className="w-full">
                <Home className="mr-2 h-4 w-4" />
                Go Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full mb-4 animate-in zoom-in-50 duration-500">
          <CheckCircle2 className="h-14 w-14 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Booking Confirmed!</h1>
        <p className="text-lg text-slate-600">Your service has been successfully scheduled</p>
        <Badge className="mt-4 text-lg px-6 py-3 bg-green-100 text-green-800 border-green-300 gap-2">
          <Sparkles className="h-4 w-4" />
          Booking #{booking.bookingNumber}
        </Badge>
      </div>

      {/* SMS Confirmation Alert */}
      <Alert className="mb-6 border-green-500 bg-green-50">
        <Phone className="h-4 w-4 text-green-600" />
        <AlertTitle className="text-green-900">SMS Confirmation Sent</AlertTitle>
        <AlertDescription className="text-green-700">
          You'll receive a text message at <span className="font-semibold">{booking.customer.phone}</span> with your booking details within the next few minutes.
        </AlertDescription>
      </Alert>

      <Separator className="my-8" />

      {/* Booking Details */}
      <div className="space-y-6">
        {/* What's Next */}
        <Card className="border-2 border-blue-200 bg-blue-50/50">
          <CardHeader>
            <CardTitle className="text-blue-900">What Happens Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-blue-900">1. Confirmation Email</p>
                <p className="text-sm text-blue-700">
                  You'll receive a confirmation email at {booking.customer.email} with all the
                  details
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-blue-900">2. 24-Hour Reminder</p>
                <p className="text-sm text-blue-700">
                  We'll send you a text reminder the day before your appointment
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-blue-900">3. We're On Our Way</p>
                <p className="text-sm text-blue-700">
                  You'll get a notification when our mechanic is heading to your location
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator className="my-8" />

        {/* Appointment Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Appointment Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-600">Date</p>
                  <p className="font-semibold text-slate-900">
                    {format(new Date(booking.scheduledDate), 'EEEE, MMMM d, yyyy')}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-600">Time</p>
                  <p className="font-semibold text-slate-900">{booking.scheduledTime}</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-slate-400 mt-0.5" />
              <div>
                <p className="text-sm text-slate-600">Location</p>
                <p className="font-semibold text-slate-900">{booking.customer.address.street}</p>
                <p className="text-sm text-slate-700">
                  {booking.customer.address.city}, {booking.customer.address.state}{' '}
                  {booking.customer.address.zip}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Services */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-blue-600" />
              Services
            </CardTitle>
            <CardDescription>
              {booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {booking.services.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between items-start p-3 bg-slate-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-slate-900">{service.name}</p>
                    <p className="text-sm text-slate-600">{service.description}</p>
                  </div>
                  <p className="font-semibold text-slate-900 ml-4">${service.basePrice}</p>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-medium text-slate-900">
                  ${booking.priceBreakdown.subtotal}
                </span>
              </div>
              {booking.priceBreakdown.travelFee > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Travel Fee</span>
                  <span className="font-medium text-slate-900">
                    ${booking.priceBreakdown.travelFee}
                  </span>
                </div>
              )}
              {booking.priceBreakdown.urgentFee > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Urgent Service</span>
                  <span className="font-medium text-slate-900">
                    ${booking.priceBreakdown.urgentFee}
                  </span>
                </div>
              )}
              <Separator className="my-2" />
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-slate-900">Total</span>
                <span className="text-2xl font-bold text-blue-600">
                  ${booking.priceBreakdown.total}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-600">Email</p>
                <p className="font-medium text-slate-900">{booking.customer.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-600">Phone</p>
                <p className="font-medium text-slate-900">{booking.customer.phone}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full gap-2">
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/book" className="flex-1">
            <Button className="w-full gap-2">
              <RefreshCw className="h-4 w-4" />
              Book Another Service
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
