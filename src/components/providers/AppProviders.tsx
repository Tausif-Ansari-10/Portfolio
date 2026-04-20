'use client';

import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';

const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), {
  ssr: false,
});

interface AppProvidersProps {
  children: ReactNode;
}

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <>
      <div className="bg-mesh opacity-30" aria-hidden="true" />
      <CustomCursor />
      <Toaster
        position="top-right"
        richColors
        closeButton
        theme="dark"
        toastOptions={{
          style: {
            background: 'rgba(13, 13, 20, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#fff',
            fontFamily: 'var(--font-body)',
            borderRadius: '12px',
            padding: '16px',
          },
        }}
      />
      {children}
    </>
  );
}
