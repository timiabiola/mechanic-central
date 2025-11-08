'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { useBooking } from '@/context/BookingContext';
import { scheduleSchema, type ScheduleFormData } from '@/lib/validators/booking.validators';
import { generateMockAvailability, getAvailableSlotsForDate } from '@/lib/mock-data/availability';
import { ArrowLeft, ArrowRight, Calendar as CalendarIcon, Clock, AlertCircle } from 'lucide-react';

export function ScheduleSelectionForm() {
  const router = useRouter();
  const { state, updateSchedule, setStep } = useBooking();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [availableSlots, setAvailableSlots] = useState<
    Array<{ date: string; time: string; available: boolean }>
  >([]);
  const [isMounted, setIsMounted] = useState(false);

  const form = useForm<ScheduleFormData>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      date: '',
      time: '',
      isUrgent: false,
    },
  });

  // Generate availability data and populate saved values on mount
  useEffect(() => {
    setIsMounted(true);
    const slots = generateMockAvailability(14);
    setAvailableSlots(slots);

    // Populate saved values after mount (prevents hydration mismatch)
    if (state.schedule.date) {
      setSelectedDate(new Date(state.schedule.date));
      form.setValue('date', state.schedule.date);
    }
    if (state.schedule.time) {
      form.setValue('time', state.schedule.time);
    }
    if (state.schedule.isUrgent) {
      form.setValue('isUrgent', state.schedule.isUrgent);
    }
  }, []); // Only run once on mount

  // Update form date when selectedDate changes
  useEffect(() => {
    if (selectedDate && isMounted) {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      form.setValue('date', dateStr);
    }
  }, [selectedDate, isMounted, form]);

  const getAvailableTimeSlotsForSelectedDate = () => {
    if (!selectedDate) return [];
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return getAvailableSlotsForDate(dateStr);
  };

  const isDayAvailable = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const slots = getAvailableSlotsForDate(dateStr);
    return slots.some((slot) => slot.available);
  };

  const onSubmit = (data: ScheduleFormData) => {
    updateSchedule({
      date: data.date,
      time: data.time,
      isUrgent: data.isUrgent,
    });
    setStep(4);
    router.push('/book/details');
  };

  const handleBack = () => {
    router.push('/book/services');
  };

  const timeSlotsForSelectedDate = getAvailableTimeSlotsForSelectedDate();
  const selectedTime = form.watch('time');
  const isUrgent = form.watch('isUrgent');

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Schedule Your Service</CardTitle>
        <CardDescription>
          Choose a date and time that works best for you. We'll come to your location.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Date Selection */}
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Date</FormLabel>
                  <FormControl>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        return date < today || !isDayAvailable(date);
                      }}
                      initialFocus
                      className="rounded-md border"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Time Slot Selection */}
            {selectedDate && (
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Select Time</FormLabel>
                    <FormDescription>
                      Available time slots for {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                    </FormDescription>
                    <FormControl>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                        {timeSlotsForSelectedDate.map((slot) => {
                          const isSelected = field.value === slot.time;
                          const isAvailable = slot.available;

                          return (
                            <Button
                              key={slot.time}
                              type="button"
                              variant={isSelected ? 'default' : 'outline'}
                              disabled={!isAvailable}
                              onClick={() => field.onChange(slot.time)}
                              className={`h-auto py-3 ${
                                isSelected
                                  ? 'bg-blue-600 hover:bg-blue-700'
                                  : isAvailable
                                    ? 'hover:border-blue-600'
                                    : 'opacity-50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                {slot.time}
                              </div>
                            </Button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Urgent Service */}
            <FormField
              control={form.control}
              name="isUrgent"
              render={({ field }) => (
                <FormItem>
                  <Card className={isUrgent ? 'border-2 border-orange-300 bg-orange-50/50' : ''}>
                    <CardContent className="pt-6">
                      <div className="flex items-start space-x-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            id="urgent"
                          />
                        </FormControl>
                        <div className="flex-1">
                          <label
                            htmlFor="urgent"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2 cursor-pointer"
                          >
                            <AlertCircle className="h-4 w-4 text-orange-600" />
                            Urgent Service Required
                          </label>
                          <FormDescription className="mt-2">
                            Need service ASAP? We'll prioritize your booking and aim for same-day or
                            next-day service.
                            <Badge variant="secondary" className="ml-2 bg-orange-100 text-orange-800">
                              +$50 fee
                            </Badge>
                          </FormDescription>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Navigation */}
            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={handleBack} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                type="submit"
                disabled={!selectedDate || !selectedTime}
                size="lg"
                className="gap-2"
              >
                Continue to Details
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
