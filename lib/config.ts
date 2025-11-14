// Environment configuration and constants

export const config = {
  // App configuration
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME || 'StudyZen',
    version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    description: 'Transform your study materials into smart learning experiences',
  },

  // API configuration
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
    timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000'),
  },

  // Database configuration
  database: {
    url: process.env.DATABASE_URL,
  },

  // Authentication configuration
  auth: {
    secret: process.env.NEXTAUTH_SECRET,
    url: process.env.NEXTAUTH_URL,
  },

  // Feature flags
  features: {
    analytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true',
    errorReporting: process.env.NEXT_PUBLIC_ENABLE_ERROR_REPORTING === 'true',
    performanceMonitoring: process.env.NEXT_PUBLIC_ENABLE_PERFORMANCE_MONITORING === 'true',
    darkMode: process.env.NEXT_PUBLIC_ENABLE_DARK_MODE !== 'false',
  },

  // Third-party services
  services: {
    googleAnalytics: process.env.NEXT_PUBLIC_GA_ID,
    sentry: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tika: {
      url: process.env.TIKA_SERVER_URL || 'http://localhost:9998',
    },
  },

  // Development configuration
  dev: {
    isDevelopment: process.env.NODE_ENV === 'development',
    isProduction: process.env.NODE_ENV === 'production',
    isTest: process.env.NODE_ENV === 'test',
    showDebugInfo: process.env.NEXT_PUBLIC_SHOW_DEBUG === 'true',
  },

  // Performance configuration
  performance: {
    enableWebVitals: process.env.NEXT_PUBLIC_ENABLE_WEB_VITALS !== 'false',
    bundleAnalyzer: process.env.ANALYZE === 'true',
  },
} as const;

// Validation function to ensure required environment variables are set
export function validateConfig() {
  const requiredEnvVars = [
    'DATABASE_URL',
    'NEXTAUTH_SECRET',
  ];

  const missingVars = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  );

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}`
    );
  }
}

// Type-safe environment variable getter
export function getEnvVar(key: string, defaultValue?: string): string {
  const value = process.env[key];
  
  if (!value && !defaultValue) {
    throw new Error(`Environment variable ${key} is not set`);
  }
  
  return value || defaultValue!;
}

// Export individual configurations for easier imports
export const { app, api, database, auth, features, services, dev, performance } = config;
