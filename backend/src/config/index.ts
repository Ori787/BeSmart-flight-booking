import * as dotenv from "dotenv";
import { Environment } from "../types";

// Load environment variables
dotenv.config();

export const configDotEnv = (): void => {
  const requiredEnvVars = ["MONGODB_URI", "JWT_SECRET", "NODE_ENV"];

  const missingVars = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  );

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(", ")}`
    );
  }
};

export const environment: Environment = {
  NODE_ENV:
    (process.env["NODE_ENV"] as "development" | "production" | "test") ||
    "development",
  PORT: parseInt(process.env["PORT"] || "8080", 10),
  MONGODB_URI:
    process.env["MONGODB_URI"] || "mongodb://localhost:27017/besmart",
  JWT_SECRET: process.env["JWT_SECRET"] || "your-secret-key",
  FRONTEND_URL: process.env["FRONTEND_URL"] || "http://localhost:3000",
  AMADEUS_CLIENT_ID: process.env["AMADEUS_CLIENT_ID"] || "",
  AMADEUS_CLIENT_SECRET: process.env["AMADEUS_CLIENT_SECRET"] || "",
};

export const databaseConfig = {
  url: environment.MONGODB_URI,
  options: {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  },
};

export const jwtConfig = {
  secret: environment.JWT_SECRET,
  expiresIn: "24h",
  refreshExpiresIn: "7d",
  issuer: "besmart-api",
  audience: "besmart-users",
};

export const corsConfig = {
  origin: environment.FRONTEND_URL,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept",
    "Origin",
  ],
  exposedHeaders: ["X-Total-Count", "X-Page-Count"],
};

export const rateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  skipFailedRequests: false,
};

export const compressionConfig = {
  level: 6,
  threshold: 1024,
  filter: (req: any, res: any) => {
    if (req.headers["x-no-compression"]) {
      return false;
    }
    return true;
  },
};

export const helmetConfig = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  noSniff: true,
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
};

export const morganConfig = {
  format: "combined",
  options: {
    skip: (req: any, res: any) => res.statusCode < 400,
    stream: {
      write: (message: string) => {
        // This will be handled by the logger
        console.log(message.trim());
      },
    },
  },
};

export const cacheConfig = {
  redis: {
    host: process.env["REDIS_HOST"] || "localhost",
    port: parseInt(process.env["REDIS_PORT"] || "6379", 10),
    password: process.env["REDIS_PASSWORD"],
    db: parseInt(process.env["REDIS_DB"] || "0", 10),
    retryDelayOnFailover: 100,
    maxRetriesPerRequest: 3,
  },
  ttl: {
    default: 300, // 5 minutes
    user: 3600, // 1 hour
    flights: 1800, // 30 minutes
    destinations: 86400, // 24 hours
  },
};

export const socketConfig = {
  cors: {
    origin: environment.FRONTEND_URL,
    methods: ["GET", "POST"],
    credentials: true,
  },
  pingTimeout: 60000,
  pingInterval: 25000,
  transports: ["websocket", "polling"],
};

export const validationConfig = {
  abortEarly: false,
  allowUnknown: true,
  stripUnknown: true,
};

export const loggingConfig = {
  level: environment.NODE_ENV === "production" ? "info" : "debug",
  format: environment.NODE_ENV === "production" ? "json" : "simple",
  transports: ["console", "file"],
  filename: "logs/app.log",
  maxSize: "10m",
  maxFiles: "5",
};

export const metricsConfig = {
  enabled: true,
  port: parseInt(process.env["METRICS_PORT"] || "9090", 10),
  path: "/metrics",
  collectDefaultMetrics: true,
  defaultMetricsPrefix: "besmart_",
};

export const securityConfig = {
  bcryptRounds: 12,
  sessionSecret: process.env["SESSION_SECRET"] || "your-session-secret",
  cookieSecret: process.env["COOKIE_SECRET"] || "your-cookie-secret",
  csrfEnabled: true,
  csrfSecret: process.env["CSRF_SECRET"] || "your-csrf-secret",
};

export const emailConfig = {
  host: process.env["EMAIL_HOST"] || "smtp.gmail.com",
  port: parseInt(process.env["EMAIL_PORT"] || "587", 10),
  secure: process.env["EMAIL_SECURE"] === "true",
  auth: {
    user: process.env["EMAIL_USER"] || "",
    pass: process.env["EMAIL_PASS"] || "",
  },
  from: process.env["EMAIL_FROM"] || "noreply@besmart.com",
};

export const amadeusConfig = {
  clientId: environment.AMADEUS_CLIENT_ID,
  clientSecret: environment.AMADEUS_CLIENT_SECRET,
  baseUrl: process.env["AMADEUS_BASE_URL"] || "https://test.api.amadeus.com/v1",
  timeout: 30000,
  retries: 3,
};

export const appConfig = {
  name: "BeSmart Flight Booking API",
  version: process.env["npm_package_version"] || "1.0.0",
  description:
    "Enterprise-grade flight booking API with real-time pricing and AI recommendations",
  author: "BeSmart Team",
  license: "MIT",
  repository: "https://github.com/besmart/flight-api",
  supportEmail: "support@besmart.com",
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedFileTypes: ["image/jpeg", "image/png", "image/gif", "application/pdf"],
  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },
  search: {
    maxResults: 100,
    defaultRadius: 50, // km
  },
};
