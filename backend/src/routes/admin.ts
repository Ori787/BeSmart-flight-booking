import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types';

export const adminRouter = Router();

adminRouter.get('/', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    message: 'Admin endpoint - coming soon',
  };
  
  res.status(200).json(response);
}); 