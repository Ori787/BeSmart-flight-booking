import { Router, Request, Response, NextFunction } from "express";
import { authService } from "../services/authService";
import { validateRequest } from "../middleware/validateRequest";
import { asyncHandler } from "../middleware/errorHandler";
import { loginSchema, registerSchema } from "../validation/authSchemas";
import { logger } from "../utils/logger";
import { ApiResponse } from "../types";

export const authRouter = Router();

// Register new user
authRouter.post(
  "/register",
  validateRequest(registerSchema),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { user, token } = await authService.register(req.body);

    const response: ApiResponse = {
      success: true,
      data: {
        user: user,
        token,
      },
      message: "User registered successfully",
    };

    logger.info("User registration completed", {
      userId: user._id,
      email: user.email,
    });

    res.status(201).json(response);
  })
);

// Login user
authRouter.post(
  "/login",
  validateRequest(loginSchema),
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { user, token } = await authService.login(req.body);

    const response: ApiResponse = {
      success: true,
      data: {
        user: user,
        token,
      },
      message: "Login successful",
    };

    logger.info("User login completed", {
      userId: user._id,
      email: user.email,
    });

    res.status(200).json(response);
  })
);

// Refresh token
authRouter.post(
  "/refresh",
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.body;

    if (!token) {
      res.status(400).json({
        success: false,
        message: "Token is required",
      });
      return;
    }

    const { token: newToken } = await authService.refreshToken(token);

    const response: ApiResponse = {
      success: true,
      data: { token: newToken },
      message: "Token refreshed successfully",
    };

    res.status(200).json(response);
  })
);

// Change password
authRouter.post(
  "/change-password",
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { currentPassword, newPassword } = req.body;
    const userId = (req as any).user?.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    await authService.changePassword(userId, currentPassword, newPassword);

    const response: ApiResponse = {
      success: true,
      message: "Password changed successfully",
    };

    res.status(200).json(response);
  })
);

// Logout (client-side token removal)
authRouter.post(
  "/logout",
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const response: ApiResponse = {
      success: true,
      message: "Logout successful",
    };

    res.status(200).json(response);
  })
);
