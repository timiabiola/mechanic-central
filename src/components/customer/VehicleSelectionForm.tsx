'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { vehicleSchema, type VehicleFormData } from '@/lib/validators/booking.validators';
import { useBooking } from '@/context/BookingContext';
import {
  VEHICLE_YEARS,
  VEHICLE_MAKES,
  MODELS_BY_MAKE,
  getEnginesForModel,
} from '@/lib/mock-data/vehicle-data';
import { ArrowRight } from 'lucide-react';

export function VehicleSelectionForm() {
  const router = useRouter();
  const { state, updateVehicle, setStep } = useBooking();
  const [selectedMake, setSelectedMake] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [availableEngines, setAvailableEngines] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  const form = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      year: undefined,
      make: '',
      model: '',
      engine: '',
    },
  });

  // Populate form with saved values after mount (prevents hydration mismatch)
  useEffect(() => {
    setIsMounted(true);
    if (state.vehicle.year) {
      form.setValue('year', state.vehicle.year);
    }
    if (state.vehicle.make) {
      form.setValue('make', state.vehicle.make);
      setSelectedMake(state.vehicle.make);
    }
    if (state.vehicle.model) {
      form.setValue('model', state.vehicle.model);
      setSelectedModel(state.vehicle.model);
    }
    if (state.vehicle.engine) {
      form.setValue('engine', state.vehicle.engine);
    }
  }, []); // Only run once on mount

  // Update available models when make changes
  useEffect(() => {
    if (selectedMake) {
      const models = MODELS_BY_MAKE[selectedMake] || [];
      setAvailableModels(models);
    } else {
      setAvailableModels([]);
      setAvailableEngines([]);
    }
  }, [selectedMake]);

  // Update available engines when model changes
  useEffect(() => {
    if (selectedModel) {
      const engines = getEnginesForModel(selectedModel);
      setAvailableEngines(engines);
    } else {
      setAvailableEngines([]);
    }
  }, [selectedModel]);

  const onSubmit = (data: VehicleFormData) => {
    updateVehicle(data);
    setStep(2);
    router.push('/book/services');
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Tell us about your vehicle</CardTitle>
        <CardDescription>
          We need some basic information to provide accurate service recommendations and pricing.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Year */}
            <FormField
              control={form.control}
              name="year"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Year</FormLabel>
                  <Select
                    onValueChange={(value) => field.onChange(parseInt(value, 10))}
                    value={field.value?.toString()}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {VEHICLE_YEARS.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Make */}
            <FormField
              control={form.control}
              name="make"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Make</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      setSelectedMake(value);
                    }}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select make" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {VEHICLE_MAKES.map((make) => (
                        <SelectItem key={make} value={make}>
                          {make}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Model */}
            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Model</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      setSelectedModel(value);
                    }}
                    value={field.value}
                    disabled={!selectedMake}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={selectedMake ? 'Select model' : 'Select make first'} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {availableModels.map((model) => (
                        <SelectItem key={model} value={model}>
                          {model}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Engine */}
            <FormField
              control={form.control}
              name="engine"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Engine</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={!selectedModel}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={selectedModel ? 'Select engine' : 'Select model first'} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {availableEngines.map((engine) => (
                        <SelectItem key={engine} value={engine}>
                          {engine}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Optional: Mileage */}
            {isMounted && (
              <div className="space-y-2">
                <label htmlFor="mileage" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Mileage (optional)
                </label>
                <Input
                  id="mileage"
                  type="number"
                  placeholder="e.g., 45000"
                  value={state.vehicle.mileage || ''}
                  onChange={(e) => updateVehicle({ mileage: parseInt(e.target.value, 10) || undefined })}
                />
              </div>
            )}

            {/* Optional: VIN */}
            {isMounted && (
              <div className="space-y-2">
                <label htmlFor="vin" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  VIN (optional)
                </label>
                <Input
                  id="vin"
                  placeholder="17-character VIN"
                  maxLength={17}
                  value={state.vehicle.vin || ''}
                  onChange={(e) => updateVehicle({ vin: e.target.value })}
                />
              </div>
            )}

            <div className="flex justify-end pt-4">
              <Button type="submit" size="lg" className="gap-2">
                Continue to Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
