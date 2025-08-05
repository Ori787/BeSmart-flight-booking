import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types';

export const searchRouter = Router();

searchRouter.get('/', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    message: 'Search endpoint - coming soon',
  };
  
  res.status(200).json(response);
}); 