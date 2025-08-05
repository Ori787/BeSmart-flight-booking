import { Request } from "express";

// User Types
export interface IUser {
  _id?: string;
  id?: string;
  first: string;
  middle?: string;
  last: string;
  PhoneNumber: string;
  email: string;
  password: string;
  country: string;
  zip: string;
  city: string;
  street: string;
  houseNumber: string;
  isBusiness: boolean;
  isAdmin: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  toPublicJSON?: () => any;
}

export interface IUserSignup {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  address?: {
    country?: string;
    zip?: number;
    city?: string;
    street?: string;
    houseNumber?: string;
  };
  isBusiness: boolean;
}

export interface IUserLogin {
  email: string;
  password: string;
}

// JWT Types
export interface IJwtPayload {
  email: string;
  isAdmin: boolean;
  id?: string;
}

// Destination Types
export interface IDestination {
  _id?: string;
  Image: string;
  Destination: string;
  Description: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Flight Types
export interface IFlightOffer {
  price: {
    total: number;
    currency: string;
  };
  itineraries: Array<{
    segments: Array<{
      departure: {
        iataCode: string;
        terminal?: string;
        at: string;
      };
      arrival: {
        iataCode: string;
        terminal?: string;
        at: string;
      };
      carrierCode: string;
      number: string;
      aircraft: {
        code: string;
      };
      operating?: {
        carrierCode: string;
      };
      duration: string;
      id: string;
      numberOfStops: number;
      blacklistedInEU: boolean;
    }>;
  }>;
  numberOfBookableSeats: number;
  itinaries: Array<{
    duration: string;
    segments: Array<{
      departure: {
        iataCode: string;
        terminal?: string;
        at: string;
      };
      arrival: {
        iataCode: string;
        terminal?: string;
        at: string;
      };
      carrierCode: string;
      number: string;
      aircraft: {
        code: string;
      };
      operating?: {
        carrierCode: string;
      };
      duration: string;
      id: string;
      numberOfStops: number;
      blacklistedInEU: boolean;
    }>;
  }>;
  pricingOptions: {
    fareType: string[];
    includedCheckedBags: {
      weight: number;
      weightUnit: string;
    };
  };
  validatingAirlineCodes: string[];
  travelerPricings: Array<{
    travelerId: string;
    fareOption: string;
    travelerType: string;
    price: {
      currency: string;
      total: string;
      base: string;
    };
    fareDetailsBySegment: Array<{
      segmentId: string;
      cabin: string;
      fareBasis: string;
      brandedFare?: string;
      classOfService: string;
      includedCheckedBags: {
        weight: number;
        weightUnit: string;
      };
    }>;
  }>;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Request Types
export interface AuthenticatedRequest extends Request {
  user?: IUser;
  token?: string;
}

// Environment Types
export interface Environment {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  MONGODB_URI: string;
  JWT_SECRET: string;
  FRONTEND_URL: string;
  AMADEUS_CLIENT_ID: string;
  AMADEUS_CLIENT_SECRET: string;
}

// Error Types
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public override message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

// Validation Types
export interface ValidationResult {
  isValid: boolean;
  errors?: string[];
}

// Service Types
export interface IAuthService {
  hashPassword(password: string): Promise<string>;
  comparePassword(password: string, hashedPassword: string): Promise<boolean>;
  generateJWT(payload: IJwtPayload): string;
  verifyJWT(token: string): IJwtPayload;
}

export interface IUserService {
  createUser(userData: IUserSignup): Promise<IUser>;
  findUserByEmail(email: string): Promise<IUser | null>;
  findUserById(id: string): Promise<IUser | null>;
  updateUser(id: string, userData: Partial<IUser>): Promise<IUser | null>;
  deleteUser(id: string): Promise<boolean>;
  getAllUsers(): Promise<IUser[]>;
}

export interface IDestinationService {
  createDestination(
    destinationData: Omit<IDestination, "_id">
  ): Promise<IDestination>;
  getAllDestinations(): Promise<IDestination[]>;
  getDestinationById(id: string): Promise<IDestination | null>;
  updateDestination(
    id: string,
    destinationData: Partial<IDestination>
  ): Promise<IDestination | null>;
  deleteDestination(id: string): Promise<boolean>;
}

export interface IFlightService {
  searchFlights(params: {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    adults: number;
  }): Promise<IFlightOffer[]>;
}
