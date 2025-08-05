import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types';

export const priceAlertsRouter = Router();

priceAlertsRouter.get('/', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    message: 'Price alerts endpoint - coming soon',
  };
  
  res.status(200).json(response);
}); 