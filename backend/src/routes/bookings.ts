import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types';

export const bookingsRouter = Router();

bookingsRouter.get('/', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    message: 'Bookings endpoint - coming soon',
  };
  
  res.status(200).json(response);
}); 