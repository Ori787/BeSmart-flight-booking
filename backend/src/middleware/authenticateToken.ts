import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ApiError, AuthenticatedRequest, IJwtPayload } from "../types";
import { jwtConfig } from "../config";
import { logger } from "../utils/logger";

export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      throw new ApiError(401, "Access token required");
    }

    const decoded = jwt.verify(token, jwtConfig.secret) as IJwtPayload;

    // Add user info to request
    req.user = {
      _id: decoded.id,
      id: decoded.id,
      email: decoded.email,
      isAdmin: decoded.isAdmin,
    } as any;

    req.token = token;

    logger.debug("Token authenticated successfully", {
      userId: decoded.id,
      email: decoded.email,
      isAdmin: decoded.isAdmin,
    });

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      logger.warn("Invalid JWT token", { error: error.message });
      next(new ApiError(401, "Invalid token"));
    } else if (error instanceof jwt.TokenExpiredError) {
      logger.warn("Expired JWT token", { error: error.message });
      next(new ApiError(401, "Token expired"));
    } else {
      logger.error("JWT verification error", { error });
      next(new ApiError(401, "Token verification failed"));
    }
  }
};

export const requireAdmin = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    next(new ApiError(401, "Authentication required"));
    return;
  }

  if (!req.user.isAdmin) {
    logger.warn("Unauthorized admin access attempt", {
      userId: req.user.id,
      email: req.user.email,
    });
    next(new ApiError(403, "Admin access required"));
    return;
  }

  next();
};

export const requireUser = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    next(new ApiError(401, "Authentication required"));
    return;
  }

  next();
};

export const optionalAuth = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (token) {
      const decoded = jwt.verify(token, jwtConfig.secret) as IJwtPayload;

      req.user = {
        id: decoded.id,
        email: decoded.email,
        isAdmin: decoded.isAdmin,
      } as any;

      req.token = token;
    }
  } catch (error) {
    // Silently ignore token errors for optional auth
    logger.debug("Optional authentication failed", {
      error: (error as Error).message,
    });
  }

  next();
};
