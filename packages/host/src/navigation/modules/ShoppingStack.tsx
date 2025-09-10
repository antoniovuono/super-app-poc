import React from 'react';
import { Loader } from '../../components/Loader';

const Shopping = React.lazy(() =>
  import('shopping/ShoppingStack').then(module => {
    // Timer is just for visual feedback of module loading
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(module as any);
      }, 4000);
    });
  }),
);

export function ShoppingStack() {
  return (
    <React.Suspense fallback={<Loader />}>
      <Shopping />
    </React.Suspense>
  );
}
