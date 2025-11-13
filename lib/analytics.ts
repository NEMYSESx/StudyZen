// Analytics and performance monitoring utilities

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

interface PerformanceMetric {
  name: string;
  value: number;
  unit: 'ms' | 'bytes' | 'count';
  timestamp: number;
}

class Analytics {
  private events: AnalyticsEvent[] = [];
  private metrics: PerformanceMetric[] = [];
  private isProduction = process.env.NODE_ENV === 'production';

  // Track custom events
  track(name: string, properties?: Record<string, any>) {
    const event: AnalyticsEvent = {
      name,
      properties,
      timestamp: Date.now(),
    };

    this.events.push(event);

    if (this.isProduction) {
      // Send to analytics service (e.g., Google Analytics, Mixpanel, etc.)
      this.sendToAnalytics(event);
    } else {
      console.log('📊 Analytics Event:', event);
    }
  }

  // Track performance metrics
  trackPerformance(name: string, value: number, unit: 'ms' | 'bytes' | 'count' = 'ms') {
    const metric: PerformanceMetric = {
      name,
      value,
      unit,
      timestamp: Date.now(),
    };

    this.metrics.push(metric);

    if (this.isProduction) {
      this.sendPerformanceMetric(metric);
    } else {
      console.log(`⚡ Performance: ${name} = ${value}${unit}`);
    }
  }

  // Track page views
  trackPageView(path: string, title?: string) {
    this.track('page_view', {
      path,
      title,
      referrer: typeof window !== 'undefined' ? document.referrer : '',
      user_agent: typeof window !== 'undefined' ? navigator.userAgent : '',
    });
  }

  // Track user interactions
  trackClick(element: string, location?: string) {
    this.track('click', {
      element,
      location,
    });
  }

  // Track errors
  trackError(error: Error, context?: string) {
    this.track('error', {
      message: error.message,
      stack: error.stack,
      context,
    });
  }

  // Track Core Web Vitals
  trackWebVitals() {
    if (typeof window === 'undefined') return;

    // Track LCP (Largest Contentful Paint)
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.trackPerformance('lcp', lastEntry.startTime);
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // Track FID (First Input Delay)
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        this.trackPerformance('fid', entry.processingStart - entry.startTime);
      });
    }).observe({ entryTypes: ['first-input'] });

    // Track CLS (Cumulative Layout Shift)
    let clsValue = 0;
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
          this.trackPerformance('cls', clsValue);
        }
      });
    }).observe({ entryTypes: ['layout-shift'] });
  }

  // Get performance insights
  getPerformanceInsights() {
    if (typeof window === 'undefined') return null;

    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    return {
      dns: navigation.domainLookupEnd - navigation.domainLookupStart,
      connection: navigation.connectEnd - navigation.connectStart,
      ttfb: navigation.responseStart - navigation.requestStart,
      download: navigation.responseEnd - navigation.responseStart,
      domParse: navigation.domInteractive - navigation.responseEnd,
      domReady: navigation.domContentLoadedEventEnd - navigation.navigationStart,
      load: navigation.loadEventEnd - navigation.navigationStart,
    };
  }

  private sendToAnalytics(event: AnalyticsEvent) {
    // Implement your analytics service integration here
    // Example: Google Analytics, Mixpanel, Amplitude, etc.
  }

  private sendPerformanceMetric(metric: PerformanceMetric) {
    // Implement your performance monitoring service integration here
    // Example: New Relic, DataDog, Sentry Performance, etc.
  }
}

// Export singleton instance
export const analytics = new Analytics();

// React hook for analytics
export function useAnalytics() {
  return {
    track: analytics.track.bind(analytics),
    trackPageView: analytics.trackPageView.bind(analytics),
    trackClick: analytics.trackClick.bind(analytics),
    trackError: analytics.trackError.bind(analytics),
    trackPerformance: analytics.trackPerformance.bind(analytics),
  };
}
