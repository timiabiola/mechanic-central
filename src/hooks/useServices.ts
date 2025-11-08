'use client';

import { useState, useEffect } from 'react';
import { Service, ServiceCategory } from '@/types/booking.types';
import { MockDataStore } from '@/lib/storage/mock-store';

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    setLoading(true);
    const data = MockDataStore.getServices();
    setServices(data);
    setLoading(false);
  };

  const getActiveServices = (): Service[] => {
    return services.filter((s) => s.isActive);
  };

  const getServiceById = (id: string): Service | undefined => {
    return services.find((s) => s.id === id);
  };

  const getServicesByCategory = (category: ServiceCategory): Service[] => {
    return services.filter((s) => s.category === category && s.isActive);
  };

  const addService = (service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newService: Service = {
      ...service,
      id: `service-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    MockDataStore.addService(newService);
    loadServices();
    return newService;
  };

  const updateService = (id: string, updates: Partial<Omit<Service, 'id' | 'createdAt'>>) => {
    MockDataStore.updateService(id, updates);
    loadServices();
  };

  const deleteService = (id: string) => {
    MockDataStore.deleteService(id);
    loadServices();
  };

  const toggleServiceStatus = (id: string) => {
    const service = getServiceById(id);
    if (service) {
      updateService(id, { isActive: !service.isActive });
    }
  };

  return {
    services,
    loading,
    loadServices,
    getActiveServices,
    getServiceById,
    getServicesByCategory,
    addService,
    updateService,
    deleteService,
    toggleServiceStatus,
  };
}
