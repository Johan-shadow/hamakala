import React, { Suspense } from 'react';
import { TrackingClient } from '@/components/TrackingClient';

export default function TrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen bg-light-surface-container-lowest md:my-6 md:rounded-3xl" />
      }
    >
      <TrackingClient />
    </Suspense>
  );
}
