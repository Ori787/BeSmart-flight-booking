import { Router, Request, Response, NextFunction } from 'express';
import { UserModel } from '../models/userModel';
import { authenticateToken, requireAdmin, requireUser } from '../middleware/authenticateToken';
import { validateId, validatePagination } from '../middleware/validateRequest';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';
import { ApiResponse } from '../types';

export const usersRouter = Router();

// Get all users (admin only)
usersRouter.get('/',
  authenticateToken,
  requireAdmin,
  validatePagination,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { page, limit, skip } = (req as any).pagination;
    
    const users = await UserModel.find()
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    
    const total = await UserModel.countDocuments();
    
    const response: ApiResponse = {
      success: true,
      data: {
        users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    };
    
    res.status(200).json(response);
  })
);

// Get user by ID
usersRouter.get('/:id',
  authenticateToken,
  validateId,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const currentUser = (req as any).user;
    
    // Users can only access their own data unless they're admin
    if (!currentUser.isAdmin && currentUser.id !== id) {
      res.status(403).json({
        success: false,
        message: 'Access denied',
      });
      return;
    }
    
    const user = await UserModel.findById(id).select('-password');
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      data: { user },
    };
    
    res.status(200).json(response);
  })
);

// Update user
usersRouter.put('/:id',
  authenticateToken,
  validateId,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const currentUser = (req as any).user;
    const updateData = req.body;
    
    // Users can only update their own data unless they're admin
    if (!currentUser.isAdmin && currentUser.id !== id) {
      res.status(403).json({
        success: false,
        message: 'Access denied',
      });
      return;
    }
    
    // Remove sensitive fields from update data
    delete updateData.password;
    delete updateData.isAdmin;
    delete updateData.email; // Email should be updated through a separate endpoint
    
    const user = await UserModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      data: { user },
      message: 'User updated successfully',
    };
    
    res.status(200).json(response);
  })
);

// Delete user (admin only)
usersRouter.delete('/:id',
  authenticateToken,
  requireAdmin,
  validateId,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    
    const user = await UserModel.findByIdAndDelete(id);
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'User deleted successfully',
    };
    
    res.status(200).json(response);
  })
);

// Get current user profile
usersRouter.get('/profile/me',
  authenticateToken,
  requireUser,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const currentUser = (req as any).user;
    
    const user = await UserModel.findById(currentUser.id).select('-password');
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      data: { user },
    };
    
    res.status(200).json(response);
  })
);

// Update current user profile
usersRouter.put('/profile/me',
  authenticateToken,
  requireUser,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const currentUser = (req as any).user;
    const updateData = req.body;
    
    // Remove sensitive fields from update data
    delete updateData.password;
    delete updateData.isAdmin;
    delete updateData.email;
    
    const user = await UserModel.findByIdAndUpdate(
      currentUser.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      data: { user },
      message: 'Profile updated successfully',
    };
    
    res.status(200).json(response);
  })
); 