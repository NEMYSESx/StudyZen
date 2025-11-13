'use client';

import { ReactNode } from 'react';
import { ErrorBoundary } from '@/components/common/error-boundary';
import { ThemeProvider } from './theme-provider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="system" storageKey="studyzen-theme">
        {children}
      </ThemeProvider>
    </ErrorBoundary>
  );
}
