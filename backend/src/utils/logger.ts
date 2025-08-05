import winston from "winston";
import { environment, loggingConfig } from "../config";

// Define log levels
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

// Define colors for each level
const colors = {
  error: "red",
  warn: "yellow",
  info: "green",
  http: "magenta",
  debug: "white",
};

// Tell winston that you want to link the colors
winston.addColors(colors);

// Define which level to log based on environment
const level = () => {
  const env = environment.NODE_ENV || "development";
  const isDevelopment = env === "development";
  return isDevelopment ? "debug" : "warn";
};

// Define format for console logs
const consoleFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss:ms" }),
  winston.format.colorize({ all: true }),
  winston.format.printf(
    (info) => `${info.timestamp} ${info.level}: ${info.message}`
  )
);

// Define format for file logs
const fileFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss:ms" }),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Define transports
const transports = [
  // Console transport
  new winston.transports.Console({
    format: consoleFormat,
  }),

  // Error file transport
  new winston.transports.File({
    filename: "logs/error.log",
    level: "error",
    format: fileFormat,
    maxsize: 5242880, // 5MB
    maxFiles: 5,
  }),

  // Combined file transport
  new winston.transports.File({
    filename: "logs/combined.log",
    format: fileFormat,
    maxsize: 5242880, // 5MB
    maxFiles: 5,
  }),
];

// Create the logger
export const logger = winston.createLogger({
  level: level(),
  levels,
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss:ms" }),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports,
  exitOnError: false,
});

// Create a stream object for Morgan
export const stream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

// Helper functions for structured logging
export const logRequest = (req: any, res: any, next: any) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const logData = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      userId: req.user?.id || "anonymous",
    };

    if (res.statusCode >= 400) {
      logger.warn("HTTP Request", logData);
    } else {
      logger.http("HTTP Request", logData);
    }
  });

  next();
};

export const logError = (error: Error, req?: any) => {
  const errorData = {
    message: error.message,
    stack: error.stack,
    url: req?.originalUrl,
    method: req?.method,
    ip: req?.ip,
    userId: req?.user?.id || "anonymous",
    userAgent: req?.get("User-Agent"),
  };

  logger.error("Application Error", errorData);
};

export const logDatabase = (
  operation: string,
  collection: string,
  duration: number,
  success: boolean
) => {
  const logData = {
    operation,
    collection,
    duration: `${duration}ms`,
    success,
  };

  if (success) {
    logger.debug("Database Operation", logData);
  } else {
    logger.error("Database Operation Failed", logData);
  }
};

export const logCache = (
  operation: string,
  key: string,
  duration: number,
  hit: boolean
) => {
  const logData = {
    operation,
    key,
    duration: `${duration}ms`,
    hit,
  };

  logger.debug("Cache Operation", logData);
};

export const logSecurity = (event: string, details: any) => {
  const logData = {
    event,
    ...details,
    timestamp: new Date().toISOString(),
  };

  logger.warn("Security Event", logData);
};

export const logPerformance = (
  operation: string,
  duration: number,
  metadata?: any
) => {
  const logData = {
    operation,
    duration: `${duration}ms`,
    ...metadata,
  };

  if (duration > 1000) {
    logger.warn("Performance Warning", logData);
  } else {
    logger.debug("Performance Metric", logData);
  }
};

// Export default logger for backward compatibility
export default logger;
