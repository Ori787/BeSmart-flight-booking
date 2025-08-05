import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  IAuthService,
  IJwtPayload,
  IUser,
  IUserLogin,
  IUserSignup,
} from "../types";
import { jwtConfig, securityConfig } from "../config";
import { logger } from "../utils/logger";
import { UserModel } from "../models/userModel";
import { ApiError } from "../types";

export class AuthService implements IAuthService {
  async hashPassword(password: string): Promise<string> {
    try {
      const saltRounds = securityConfig.bcryptRounds;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      logger.debug("Password hashed successfully");
      return hashedPassword;
    } catch (error) {
      logger.error("Password hashing failed:", error);
      throw new ApiError(500, "Password hashing failed");
    }
  }

  async comparePassword(
    password: string,
    hashedPassword: string
  ): Promise<boolean> {
    try {
      const isMatch = await bcrypt.compare(password, hashedPassword);

      logger.debug("Password comparison completed", { isMatch });
      return isMatch;
    } catch (error) {
      logger.error("Password comparison failed:", error);
      throw new ApiError(500, "Password comparison failed");
    }
  }

  generateJWT(payload: IJwtPayload): string {
    try {
      const token = jwt.sign(payload, jwtConfig.secret, {
        expiresIn: jwtConfig.expiresIn,
        issuer: jwtConfig.issuer,
        audience: jwtConfig.audience,
      });

      logger.debug("JWT token generated successfully", {
        email: payload.email,
        isAdmin: payload.isAdmin,
      });

      return token;
    } catch (error) {
      logger.error("JWT generation failed:", error);
      throw new ApiError(500, "Token generation failed");
    }
  }

  verifyJWT(token: string): IJwtPayload {
    try {
      const decoded = jwt.verify(token, jwtConfig.secret) as IJwtPayload;

      logger.debug("JWT token verified successfully", {
        email: decoded.email,
        isAdmin: decoded.isAdmin,
      });

      return decoded;
    } catch (error) {
      logger.warn("JWT verification failed:", error);
      throw new ApiError(401, "Invalid token");
    }
  }

  async register(
    userData: IUserSignup
  ): Promise<{ user: IUser; token: string }> {
    try {
      // Check if user already exists
      const existingUser = await UserModel.findOne({ email: userData.email });
      if (existingUser) {
        throw new ApiError(409, "User with this email already exists");
      }

      // Hash password
      const hashedPassword = await this.hashPassword(userData.password);

      // Create user object
      const userObject = {
        first: userData.firstName,
        last: userData.lastName,
        PhoneNumber: userData.phone,
        email: userData.email,
        password: hashedPassword,
        country: userData.address?.country || "",
        zip: userData.address?.zip?.toString() || "",
        city: userData.address?.city || "",
        street: userData.address?.street || "",
        houseNumber: userData.address?.houseNumber || "",
        isBusiness: userData.isBusiness,
        isAdmin: false,
      };

      // Save user to database
      const user = await UserModel.create(userObject);

      // Generate JWT token
      const token = this.generateJWT({
        email: user.email,
        isAdmin: user.isAdmin,
        id: user._id?.toString(),
      });

      logger.info("User registered successfully", {
        userId: user._id,
        email: user.email,
      });

      return { user: user.toObject(), token };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      logger.error("User registration failed:", error);
      throw new ApiError(500, "Registration failed");
    }
  }

  async login(loginData: IUserLogin): Promise<{ user: IUser; token: string }> {
    try {
      // Find user by email
      const user = await UserModel.findOne({ email: loginData.email });
      if (!user) {
        throw new ApiError(401, "Invalid email or password");
      }

      // Verify password
      const isPasswordValid = await this.comparePassword(
        loginData.password,
        user.password
      );
      if (!isPasswordValid) {
        logger.warn("Failed login attempt", { email: loginData.email });
        throw new ApiError(401, "Invalid email or password");
      }

      // Generate JWT token
      const token = this.generateJWT({
        email: user.email,
        isAdmin: user.isAdmin,
        id: user._id?.toString(),
      });

      logger.info("User logged in successfully", {
        userId: user._id,
        email: user.email,
      });

      return { user: user.toObject(), token };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      logger.error("User login failed:", error);
      throw new ApiError(500, "Login failed");
    }
  }

  async refreshToken(token: string): Promise<{ token: string }> {
    try {
      // Verify current token
      const decoded = this.verifyJWT(token);

      // Generate new token
      const newToken = this.generateJWT({
        email: decoded.email,
        isAdmin: decoded.isAdmin,
        id: decoded.id,
      });

      logger.debug("Token refreshed successfully", {
        email: decoded.email,
      });

      return { token: newToken };
    } catch (error) {
      logger.error("Token refresh failed:", error);
      throw new ApiError(401, "Token refresh failed");
    }
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    try {
      // Find user
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new ApiError(404, "User not found");
      }

      // Verify current password
      const isCurrentPasswordValid = await this.comparePassword(
        currentPassword,
        user.password
      );
      if (!isCurrentPasswordValid) {
        throw new ApiError(401, "Current password is incorrect");
      }

      // Hash new password
      const hashedNewPassword = await this.hashPassword(newPassword);

      // Update password
      user.password = hashedNewPassword;
      await user.save();

      logger.info("Password changed successfully", {
        userId: user._id,
        email: user.email,
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      logger.error("Password change failed:", error);
      throw new ApiError(500, "Password change failed");
    }
  }
}

export const authService = new AuthService();
