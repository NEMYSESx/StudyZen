import dynamic from 'next/dynamic';
import { ComponentType } from 'react';
import { LoadingSpinner } from '@/components/common/loading-spinner';

// Dynamic loading utility with consistent loading states
export function createDynamicComponent<T = {}>(
  importFn: () => Promise<{ default: ComponentType<T> }>,
  options: {
    loading?: () => JSX.Element;
    error?: ComponentType<{ error: Error; retry: () => void }>;
    ssr?: boolean;
  } = {}
) {
  const {
    loading: LoadingComponent = () => <LoadingSpinner />,
    ssr = true,
  } = options;

  return dynamic(importFn, {
    loading: LoadingComponent,
    ssr,
  });
}

// Pre-configured dynamic loaders for common patterns
export const dynamicLoaders = {
  // For heavy sections that can be lazy loaded
  section: (importFn: () => Promise<{ default: ComponentType<any> }>) =>
    createDynamicComponent(importFn, {
      loading: () => {
        const React = require('react');
        return React.createElement('div', 
          { className: "min-h-[400px] flex items-center justify-center" },
          React.createElement(LoadingSpinner, { size: "lg", text: "Loading section..." })
        );
      },
      ssr: false,
    }),

  // For modals and overlays  
  modal: (importFn: () => Promise<{ default: ComponentType<any> }>) =>
    createDynamicComponent(importFn, {
      loading: () => {
        const React = require('react');
        return React.createElement('div',
          { className: "fixed inset-0 bg-black/50 flex items-center justify-center" },
          React.createElement(LoadingSpinner, { size: "lg" })
        );
      },
      ssr: false,
    }),
};

// Route-based code splitting helper
export function createRouteComponent(
  importFn: () => Promise<{ default: ComponentType<any> }>
) {
  return createDynamicComponent(importFn, {
    loading: () => {
      const React = require('react');
      return React.createElement('div',
        { className: "min-h-screen flex items-center justify-center" },
        React.createElement(LoadingSpinner, { size: "lg", text: "Loading page..." })
      );
    },
    ssr: true,
  });
}
