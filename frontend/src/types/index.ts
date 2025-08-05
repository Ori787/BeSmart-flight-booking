// Core application types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  preferences?: UserPreferences;
}

export type UserRole = 'user' | 'admin' | 'business';

export interface UserPreferences {
  preferredAirlines?: string[];
  preferredSeatClass?: SeatClass;
  notifications: NotificationSettings;
  currency: string;
  language: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  priceAlerts: boolean;
  flightUpdates: boolean;
}

// Flight and booking types
export interface Flight {
  id: string;
  flightNumber: string;
  airline: Airline;
  departure: FlightLeg;
  arrival: FlightLeg;
  aircraft: Aircraft;
  pricing: FlightPricing;
  availability: FlightAvailability;
  amenities: FlightAmenities;
  status: FlightStatus;
  duration: number; // in minutes
  stops: Stop[];
  carbonFootprint: number; // in kg CO2
}

export interface FlightLeg {
  airport: Airport;
  terminal?: string;
  gate?: string;
  scheduledTime: Date;
  actualTime?: Date;
  status: FlightLegStatus;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface Airline {
  code: string;
  name: string;
  logo: string;
  alliance?: string;
  rating: number;
}

export interface Aircraft {
  type: string;
  manufacturer: string;
  model: string;
  capacity: number;
  age: number;
}

export interface FlightPricing {
  basePrice: number;
  taxes: number;
  fees: number;
  totalPrice: number;
  currency: string;
  fareClass: FareClass;
  refundable: boolean;
  changeable: boolean;
  cancellationPolicy: CancellationPolicy;
  priceHistory: PriceHistoryEntry[];
}

export interface PriceHistoryEntry {
  date: Date;
  price: number;
  change: number;
}

export interface FlightAvailability {
  totalSeats: number;
  availableSeats: number;
  seatMap: SeatMap;
  waitlist: boolean;
}

export interface SeatMap {
  rows: SeatRow[];
}

export interface SeatRow {
  rowNumber: string;
  seats: Seat[];
}

export interface Seat {
  id: string;
  number: string;
  class: SeatClass;
  position: SeatPosition;
  price: number;
  available: boolean;
  features: SeatFeature[];
}

export type SeatClass = 'economy' | 'premium_economy' | 'business' | 'first';
export type SeatPosition = 'window' | 'middle' | 'aisle';
export type SeatFeature =
  | 'extra_legroom'
  | 'power_outlet'
  | 'wifi'
  | 'meal_included';

export interface FlightAmenities {
  wifi: boolean;
  entertainment: boolean;
  powerOutlets: boolean;
  meals: MealType[];
  baggage: BaggageAllowance;
  loungeAccess: boolean;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'beverage';

export interface BaggageAllowance {
  carryOn: number;
  checked: number;
  weightLimit: number;
}

export interface Stop {
  airport: Airport;
  duration: number; // in minutes
  type: StopType;
}

export type StopType = 'layover' | 'connection' | 'technical';

export type FlightStatus =
  | 'scheduled'
  | 'boarding'
  | 'departed'
  | 'arrived'
  | 'delayed'
  | 'cancelled';
export type FlightLegStatus =
  | 'on_time'
  | 'delayed'
  | 'cancelled'
  | 'departed'
  | 'arrived';
export type FareClass = 'basic' | 'standard' | 'flexible' | 'premium';

export interface CancellationPolicy {
  refundable: boolean;
  changeable: boolean;
  cancellationFee: number;
  changeFee: number;
  deadline: Date;
}

// Booking types
export interface Booking {
  id: string;
  userId: string;
  flights: Flight[];
  passengers: Passenger[];
  pricing: BookingPricing;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
  specialRequests?: string[];
  insurance?: InsuranceOption;
}

export interface Passenger {
  id: string;
  type: PassengerType;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  passportNumber?: string;
  nationality: string;
  seatPreference?: SeatPreference;
  specialAssistance?: SpecialAssistance[];
}

export type PassengerType = 'adult' | 'child' | 'infant';
export type SeatPreference = 'window' | 'aisle' | 'front' | 'back' | 'exit_row';
export type SpecialAssistance =
  | 'wheelchair'
  | 'visual_impairment'
  | 'hearing_impairment'
  | 'mobility_assistance';

export interface BookingPricing {
  subtotal: number;
  taxes: number;
  fees: number;
  insurance?: number;
  total: number;
  currency: string;
  breakdown: PricingBreakdown;
}

export interface PricingBreakdown {
  baseFare: number;
  fuelSurcharge: number;
  airportTaxes: number;
  serviceFees: number;
  insuranceFees?: number;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'refunded';

export interface InsuranceOption {
  type: InsuranceType;
  price: number;
  coverage: InsuranceCoverage;
}

export type InsuranceType = 'basic' | 'premium' | 'comprehensive';
export interface InsuranceCoverage {
  medical: number;
  tripCancellation: number;
  baggage: number;
  flightDelay: number;
}

// Search and filter types
export interface FlightSearch {
  origin: string;
  destination: string;
  departureDate: Date;
  returnDate?: Date;
  passengers: PassengerCount;
  cabinClass: SeatClass;
  directFlightsOnly?: boolean;
  maxPrice?: number;
  preferredAirlines?: string[];
  maxStops?: number;
}

export interface PassengerCount {
  adults: number;
  children: number;
  infants: number;
}

export interface SearchFilters {
  priceRange: [number, number];
  airlines: string[];
  stops: StopFilter[];
  departureTime: TimeRange[];
  arrivalTime: TimeRange[];
  duration: DurationRange;
  amenities: string[];
}

export type StopFilter = 'direct' | 'one_stop' | 'two_plus_stops';
export interface TimeRange {
  start: string; // HH:MM format
  end: string;
}
export interface DurationRange {
  min: number;
  max: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  pagination?: PaginationInfo;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Real-time types
export interface PriceAlert {
  id: string;
  userId: string;
  flightId: string;
  targetPrice: number;
  currentPrice: number;
  isActive: boolean;
  createdAt: Date;
}

export interface FlightUpdate {
  flightId: string;
  type: UpdateType;
  oldValue: any;
  newValue: any;
  timestamp: Date;
}

export type UpdateType =
  | 'price_change'
  | 'schedule_change'
  | 'gate_change'
  | 'status_change';

// UI State types
export interface AppState {
  user: UserState;
  flights: FlightState;
  bookings: BookingState;
  search: SearchState;
  ui: UIState;
}

export interface UserState {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface FlightState {
  searchResults: Flight[];
  selectedFlight: Flight | null;
  isLoading: boolean;
  error: string | null;
  filters: SearchFilters;
}

export interface BookingState {
  bookings: Booking[];
  currentBooking: Booking | null;
  isLoading: boolean;
  error: string | null;
}

export interface SearchState {
  currentSearch: FlightSearch | null;
  searchHistory: FlightSearch[];
  savedSearches: SavedSearch[];
}

export interface SavedSearch {
  id: string;
  name: string;
  search: FlightSearch;
  createdAt: Date;
  lastUsed: Date;
}

export interface UIState {
  theme: Theme;
  language: string;
  sidebarOpen: boolean;
  notifications: Notification[];
  loadingStates: Record<string, boolean>;
}

export interface Theme {
  mode: 'light' | 'dark';
  primaryColor: string;
  secondaryColor: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  action?: NotificationAction;
}

export type NotificationType = 'success' | 'error' | 'warning' | 'info';
export interface NotificationAction {
  label: string;
  onClick: () => void;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface FlightSearchForm {
  origin: string;
  destination: string;
  departureDate: Date;
  returnDate?: Date;
  adults: number;
  children: number;
  infants: number;
  cabinClass: SeatClass;
  directFlightsOnly: boolean;
}

// Utility types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
  label: string;
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

// Environment and configuration types
export interface AppConfig {
  apiUrl: string;
  environment: 'development' | 'staging' | 'production';
  features: FeatureFlags;
  analytics: AnalyticsConfig;
  name: string;
  description: string;
  supportEmail: string;
  privacyPolicyUrl: string;
  termsOfServiceUrl: string;
  helpCenterUrl: string;
}

export interface FeatureFlags {
  realTimePricing: boolean;
  socialFeatures: boolean;
  advancedSearch: boolean;
  seatSelection: boolean;
  mealPreference: boolean;
  loungeAccess: boolean;
  multiCity: boolean;
  priceAlerts: boolean;
  aiRecommendations: boolean;
  offlineSupport: boolean;
  pwa: boolean;
  darkMode: boolean;
  multiLanguage: boolean;
  accessibility: boolean;
  debug: boolean;
  priceHistory: boolean;
  fareComparison: boolean;
  loyaltyProgram: boolean;
  mobileApp: boolean;
  voiceSearch: boolean;
  virtualReality: boolean;
}

export interface AnalyticsConfig {
  enabled: boolean;
  trackingId: string;
  events: string[];
}
