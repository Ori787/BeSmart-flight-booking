import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';
import { ApiError } from '../types';
import { validationConfig } from '../config';
import { logger } from '../utils/logger';

export const validateRequest = (schema: Schema, property: 'body' | 'query' | 'params' = 'body') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { error, value } = schema.validate(req[property], validationConfig);
      
      if (error) {
        const errorMessage = error.details.map(detail => detail.message).join(', ');
        logger.warn('Validation error', {
          property,
          errors: error.details,
          value: req[property],
        });
        
        throw new ApiError(400, `Validation error: ${errorMessage}`);
      }

      // Replace the request property with validated data
      req[property] = value;
      
      logger.debug('Request validation successful', {
        property,
        value: Object.keys(value).length,
      });

      next();
    } catch (error) {
      next(error);
    }
  };
};

export const validateId = (req: Request, res: Response, next: NextFunction): void => {
  const { id } = req.params;
  
  if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
    logger.warn('Invalid ID format', { id });
    next(new ApiError(400, 'Invalid ID format'));
    return;
  }

  next();
};

export const validatePagination = (req: Request, res: Response, next: NextFunction): void => {
  const { page = 1, limit = 20 } = req.query;
  
  const pageNum = parseInt(page as string, 10);
  const limitNum = parseInt(limit as string, 10);
  
  if (isNaN(pageNum) || pageNum < 1) {
    next(new ApiError(400, 'Invalid page number'));
    return;
  }
  
  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    next(new ApiError(400, 'Invalid limit (must be between 1 and 100)'));
    return;
  }

  // Add validated pagination to request
  (req as any).pagination = {
    page: pageNum,
    limit: limitNum,
    skip: (pageNum - 1) * limitNum,
  };

  next();
};

export const validateSearchParams = (req: Request, res: Response, next: NextFunction): void => {
  const { q, sort, order } = req.query;
  
  // Validate search query
  if (q && typeof q !== 'string') {
    next(new ApiError(400, 'Search query must be a string'));
    return;
  }
  
  // Validate sort field
  if (sort && typeof sort !== 'string') {
    next(new ApiError(400, 'Sort field must be a string'));
    return;
  }
  
  // Validate sort order
  if (order && !['asc', 'desc'].includes(order as string)) {
    next(new ApiError(400, 'Sort order must be "asc" or "desc"'));
    return;
  }

  // Add validated search params to request
  (req as any).searchParams = {
    query: q as string,
    sort: sort as string || 'createdAt',
    order: order as string || 'desc',
  };

  next();
}; 