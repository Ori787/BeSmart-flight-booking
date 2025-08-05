import { Request, Response, NextFunction } from "express";
import { logger } from "../utils/logger";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();

  // Log request start
  logger.debug("Request started", {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get("User-Agent"),
    userId: (req as any).user?.id || "anonymous",
  });

  // Override res.end to log response
  const originalEnd = res.end;
  res.end = function (chunk?: any, encoding?: any) {
    const duration = Date.now() - start;

    // Log request completion
    const logData = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      userId: (req as any).user?.id || "anonymous",
      contentLength: res.get("Content-Length") || 0,
    };

    if (res.statusCode >= 400) {
      logger.warn("Request completed with error", logData);
    } else if (res.statusCode >= 300) {
      logger.info("Request redirected", logData);
    } else {
      logger.debug("Request completed successfully", logData);
    }

    // Call original end method
    return originalEnd.call(this, chunk, encoding);
  };

  next();
};
