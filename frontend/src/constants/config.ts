import { AppConfig, FeatureFlags, AnalyticsConfig } from '../types';

// Environment detection
const isDevelopment = process.env['NODE_ENV'] === 'development';
const isProduction = process.env['NODE_ENV'] === 'production';
const isStaging = process.env['NODE_ENV'] === 'staging';

// API Configuration
const API_CONFIG = {
  baseUrl: process.env['REACT_APP_API_URL'] || 'http://localhost:8080',
  version: 'v1',
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
  endpoints: {
    auth: '/api/v1/auth',
    users: '/api/v1/users',
    flights: '/api/v1/flights',
    bookings: '/api/v1/bookings',
    search: '/api/v1/search',
    priceAlerts: '/api/v1/price-alerts',
    admin: '/api/v1/admin',
    health: '/api/v1/health',
  },
} as const;

// Feature Flags
const FEATURE_FLAGS: FeatureFlags = {
  realTimePricing: true,
  aiRecommendations: true,
  priceAlerts: true,
  socialFeatures: !isProduction, // Disable in production initially
  advancedSearch: true,
  seatSelection: true,
  mealPreference: true,
  loungeAccess: true,
  multiCity: true,
  priceHistory: true,
  fareComparison: true,
  loyaltyProgram: true,
  mobileApp: false, // Coming soon
  voiceSearch: false, // Coming soon
  virtualReality: false, // Future feature
  offlineSupport: false,
  pwa: false,
  darkMode: true,
  multiLanguage: true,
  accessibility: true,
  debug: isDevelopment,
};

// Analytics Configuration
const ANALYTICS_CONFIG: AnalyticsConfig = {
  enabled: isProduction || isStaging,
  trackingId: process.env['REACT_APP_GA_TRACKING_ID'] || '',
  events: [
    'page_view',
    'user_signup',
    'user_login',
    'flight_search',
    'booking',
    'feature_usage',
  ],
};

// Application Configuration
export const APP_CONFIG: AppConfig = {
  apiUrl: API_CONFIG.baseUrl,
  environment:
    (process.env['NODE_ENV'] as 'development' | 'staging' | 'production') ||
    'development',
  features: FEATURE_FLAGS,
  analytics: ANALYTICS_CONFIG,
  name: 'BeSmart Flight Booking',
  description:
    'AI-Powered Flight Booking Platform with Real-time Pricing and Smart Recommendations',
  supportEmail: 'support@besmart.com',
  privacyPolicyUrl: 'https://besmart.com/privacy',
  termsOfServiceUrl: 'https://besmart.com/terms',
  helpCenterUrl: 'https://help.besmart.com',
};

// UI Configuration
export const UI_CONFIG = {
  theme: {
    defaultMode: 'light' as const,
    enableSystemPreference: true,
    enableAnimation: true,
    enableRipple: true,
  },
  layout: {
    sidebarWidth: 280,
    headerHeight: 64,
    footerHeight: 60,
    maxContentWidth: 1200,
    mobileBreakpoint: 768,
    tabletBreakpoint: 1024,
  },
  animation: {
    duration: {
      fast: 150,
      normal: 300,
      slow: 500,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    },
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 20, 50],
    maxPageSize: 100,
  },
  search: {
    debounceDelay: 300,
    maxRecentSearches: 10,
    maxSavedSearches: 20,
    autoCompleteLimit: 10,
  },
  notifications: {
    maxVisible: 5,
    autoHideDuration: 6000,
    position: 'top-right' as const,
  },
} as const;

// Flight Search Configuration
export const FLIGHT_CONFIG = {
  search: {
    maxPassengers: {
      adults: 9,
      children: 9,
      infants: 9,
      total: 9,
    },
    dateRange: {
      minDays: 0,
      maxDays: 365,
      defaultReturnDays: 7,
    },
    priceRange: {
      min: 0,
      max: 10000,
      currency: 'USD',
    },
    stops: {
      max: 3,
      default: 'any',
    },
    cabinClasses: [
      { value: 'economy', label: 'Economy', icon: '🛋️' },
      { value: 'premium_economy', label: 'Premium Economy', icon: '💺' },
      { value: 'business', label: 'Business', icon: '💼' },
      { value: 'first', label: 'First Class', icon: '👑' },
    ],
  },
  booking: {
    maxPassengers: 9,
    requirePassport: false,
    allowInfantOnLap: true,
    requireSeatSelection: false,
    allowSpecialAssistance: true,
    insuranceRequired: false,
  },
  pricing: {
    updateInterval: 300000, // 5 minutes
    priceHistoryDays: 30,
    showPriceBreakdown: true,
    showFareComparison: true,
    enableDynamicPricing: true,
  },
  realTime: {
    enabled: true,
    updateInterval: 30000, // 30 seconds
    socketUrl: process.env['REACT_APP_SOCKET_URL'] || 'ws://localhost:8080',
    reconnectAttempts: 5,
    reconnectDelay: 1000,
  },
} as const;

// Validation Configuration
export const VALIDATION_CONFIG = {
  password: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
  },
  email: {
    maxLength: 254,
    allowPlusSign: true,
  },
  name: {
    minLength: 2,
    maxLength: 50,
    allowSpecialChars: false,
  },
  phone: {
    format: 'international',
    allowExtensions: false,
  },
  passport: {
    minLength: 6,
    maxLength: 9,
    format: 'alphanumeric',
  },
} as const;

// Error Configuration
export const ERROR_CONFIG = {
  retry: {
    maxAttempts: 3,
    baseDelay: 1000,
    maxDelay: 10000,
    backoffMultiplier: 2,
  },
  reporting: {
    enabled: isProduction || isStaging,
    endpoint: process.env['REACT_APP_ERROR_REPORTING_URL'],
    sampleRate: isProduction ? 0.1 : 1.0, // 10% in production, 100% in dev
    ignorePatterns: [/Network Error/, /timeout/, /cancelled/],
  },
  messages: {
    network: 'Network error. Please check your connection and try again.',
    server: 'Server error. Please try again later.',
    validation: 'Please check your input and try again.',
    authentication: 'Authentication failed. Please log in again.',
    authorization: 'You do not have permission to perform this action.',
    notFound: 'The requested resource was not found.',
    timeout: 'Request timed out. Please try again.',
    unknown: 'An unexpected error occurred. Please try again.',
  },
} as const;

// Performance Configuration
export const PERFORMANCE_CONFIG = {
  lazyLoading: {
    enabled: true,
    threshold: 0.1,
    rootMargin: '50px',
  },
  caching: {
    enabled: true,
    maxAge: 5 * 60 * 1000, // 5 minutes
    maxSize: 100,
  },
  compression: {
    enabled: true,
    level: 6,
  },
  monitoring: {
    enabled: isProduction || isStaging,
    sampleRate: 0.1,
    metrics: [
      'first-contentful-paint',
      'largest-contentful-paint',
      'first-input-delay',
      'cumulative-layout-shift',
    ],
  },
} as const;

// Security Configuration
export const SECURITY_CONFIG = {
  csrf: {
    enabled: true,
    tokenHeader: 'X-CSRF-Token',
  },
  cors: {
    enabled: true,
    allowCredentials: true,
  },
  contentSecurityPolicy: {
    enabled: true,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'", API_CONFIG.baseUrl],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  rateLimiting: {
    enabled: true,
    maxRequests: 100,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
} as const;

// Development Configuration
export const DEV_CONFIG = {
  debug: isDevelopment,
  mockData: isDevelopment,
  hotReload: isDevelopment,
  devTools: isDevelopment,
  logging: {
    level: isDevelopment ? 'debug' : 'error',
    enableConsole: isDevelopment,
    enableRemote: isProduction || isStaging,
  },
} as const;

// Export all configurations
export { API_CONFIG, FEATURE_FLAGS, ANALYTICS_CONFIG };
