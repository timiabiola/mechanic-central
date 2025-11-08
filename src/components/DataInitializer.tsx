'use client';

import { useEffect } from 'react';
import { MockDataStore } from '@/lib/storage/mock-store';

export function DataInitializer() {
  useEffect(() => {
    // Initialize mock data on first app load
    MockDataStore.initialize();
  }, []);

  return null;
}
