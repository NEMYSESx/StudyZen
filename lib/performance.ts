import { memo, lazy, ComponentType } from 'react';

// Memoization utility with display name preservation
export function withMemo<T extends ComponentType<any>>(
  Component: T,
  displayName?: string
): ComponentType<any> {
  const MemoizedComponent = memo(Component);
  
  if (displayName) {
    MemoizedComponent.displayName = displayName;
  } else if (Component.displayName || Component.name) {
    MemoizedComponent.displayName = `Memo(${Component.displayName || Component.name})`;
  }
  
  return MemoizedComponent;
}

// Lazy loading utility with better error handling
export function withLazy<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>,
  fallback?: ComponentType
) {
  const LazyComponent = lazy(importFn);
  
  if (fallback) {
    return {
      Component: LazyComponent,
      Fallback: fallback,
    };
  }
  
  return LazyComponent;
}

// Performance monitoring utilities
export const perf = {
  // Mark performance points
  mark: (name: string) => {
    if (typeof window !== 'undefined' && window.performance) {
      window.performance.mark(name);
    }
  },

  // Measure performance between marks
  measure: (name: string, startMark: string, endMark?: string) => {
    if (typeof window !== 'undefined' && window.performance) {
      window.performance.measure(name, startMark, endMark);
      const measure = window.performance.getEntriesByName(name)[0];
      return measure?.duration;
    }
    return 0;
  },

  // Log component render time
  logRenderTime: (componentName: string, duration: number) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔥 ${componentName} rendered in ${duration.toFixed(2)}ms`);
    }
  },
};

// Intersection Observer hook for lazy loading
export function createIntersectionObserver(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options?: IntersectionObserverInit
) {
  if (typeof window === 'undefined') return null;
  
  return new IntersectionObserver(callback, {
    threshold: 0.1,
    rootMargin: '50px',
    ...options,
  });
}

// Debounce utility for performance
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle utility for performance
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
