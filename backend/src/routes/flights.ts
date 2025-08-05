import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types';

export const flightsRouter = Router();

flightsRouter.get('/search', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    message: 'Flight search endpoint - coming soon',
  };
  
  res.status(200).json(response);
}); 