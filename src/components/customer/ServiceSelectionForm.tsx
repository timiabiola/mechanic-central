'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useBooking } from '@/context/BookingContext';
import { useServices } from '@/hooks/useServices';
import { Service, ServiceCategory } from '@/types/booking.types';
import { ArrowLeft, ArrowRight, Wrench, Clock, DollarSign } from 'lucide-react';

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  maintenance: 'Maintenance',
  repair: 'Repairs',
  diagnostic: 'Diagnostics',
  inspection: 'Inspections',
};

const CATEGORY_DESCRIPTIONS: Record<ServiceCategory, string> = {
  maintenance: 'Regular upkeep to keep your vehicle running smoothly',
  repair: 'Fix specific issues and restore functionality',
  diagnostic: 'Identify problems with advanced testing',
  inspection: 'Comprehensive vehicle assessments',
};

export function ServiceSelectionForm() {
  const router = useRouter();
  const { state, updateServices, setStep } = useBooking();
  const { services, loading } = useServices();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Prevent hydration mismatch by initializing state after mount
  useEffect(() => {
    setIsMounted(true);
    setSelectedIds(state.selectedServiceIds);
  }, [state.selectedServiceIds]);

  const activeServices = services.filter((s) => s.isActive);

  const servicesByCategory = activeServices.reduce(
    (acc, service) => {
      if (!acc[service.category]) {
        acc[service.category] = [];
      }
      acc[service.category].push(service);
      return acc;
    },
    {} as Record<ServiceCategory, Service[]>
  );

  const toggleService = (serviceId: string) => {
    setSelectedIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    return selectedIds.reduce((sum, id) => {
      const service = activeServices.find((s) => s.id === id);
      return sum + (service?.basePrice || 0);
    }, 0);
  };

  const calculateDuration = () => {
    return selectedIds.reduce((sum, id) => {
      const service = activeServices.find((s) => s.id === id);
      return sum + (service?.estimatedDuration || 0);
    }, 0);
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const handleContinue = () => {
    if (selectedIds.length === 0) return;
    updateServices(selectedIds);
    setStep(3);
    router.push('/book/schedule');
  };

  const handleBack = () => {
    router.push('/book');
  };

  if (loading || !isMounted) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="p-12">
          <div className="text-center text-slate-500">Loading services...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Service Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Select your services</CardTitle>
          <CardDescription>
            Choose one or more services you need. Prices shown are base rates and may vary based on
            your vehicle.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {Object.entries(servicesByCategory).map(([category, categoryServices]) => (
            <div key={category}>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-blue-600" />
                  {CATEGORY_LABELS[category as ServiceCategory]}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {CATEGORY_DESCRIPTIONS[category as ServiceCategory]}
                </p>
              </div>

              <div className="grid gap-4">
                {categoryServices.map((service) => {
                  const isSelected = selectedIds.includes(service.id);

                  return (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all ${
                        isSelected
                          ? 'border-2 border-blue-600 bg-blue-50/50'
                          : 'border hover:border-blue-200 hover:shadow-md'
                      }`}
                      onClick={() => toggleService(service.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={() => toggleService(service.id)}
                            className="mt-1"
                          />

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h4 className="font-semibold text-slate-900">{service.name}</h4>
                                <p className="text-sm text-slate-600 mt-1">{service.description}</p>
                              </div>

                              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                                <div className="flex items-center gap-1 text-lg font-bold text-slate-900">
                                  <DollarSign className="h-4 w-4" />
                                  {service.basePrice}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-slate-500">
                                  <Clock className="h-3 w-3" />
                                  {formatDuration(service.estimatedDuration)}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Separator className="mt-6" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Summary Card */}
      {selectedIds.length > 0 && (
        <Card className="border-2 border-blue-200 bg-blue-50/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700">
                  {selectedIds.length} service{selectedIds.length !== 1 ? 's' : ''} selected
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Estimated duration: {formatDuration(calculateDuration())}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-600 mb-1">Estimated base total</p>
                <p className="text-2xl font-bold text-blue-600">${calculateTotal()}</p>
                <p className="text-xs text-slate-500 mt-1">Final price may vary</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={selectedIds.length === 0}
          size="lg"
          className="gap-2"
        >
          Continue to Schedule
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
