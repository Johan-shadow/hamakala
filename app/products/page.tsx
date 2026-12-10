import React, { Suspense } from 'react';
import { ProductsClient } from '@/components/ProductsClient';

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen bg-light-surface-container-lowest md:my-6 md:rounded-3xl" />
      }
    >
      <ProductsClient />
    </Suspense>
  );
}
