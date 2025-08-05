import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types';

export const DestinationRouter = Router();

DestinationRouter.get('/', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    data: [
      {
        _id: '1',
        Image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        Destination: 'Paris, France',
        Description: 'The City of Light awaits with its iconic Eiffel Tower, world-class museums, and charming cafes.',
      },
      {
        _id: '2',
        Image: 'https://images.unsplash.com/photo-1502602898534-8610c9e3d1f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        Destination: 'Tokyo, Japan',
        Description: 'Experience the perfect blend of tradition and innovation in this vibrant metropolis.',
      },
      {
        _id: '3',
        Image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        Destination: 'New York, USA',
        Description: 'The Big Apple offers endless entertainment, iconic landmarks, and diverse culture.',
      },
      {
        _id: '4',
        Image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        Destination: 'Venice, Italy',
        Description: 'Float through the romantic canals of this timeless Italian city.',
      },
      {
        _id: '5',
        Image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        Destination: 'Barcelona, Spain',
        Description: 'Discover stunning architecture, beautiful beaches, and vibrant Catalan culture.',
      },
      {
        _id: '6',
        Image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        Destination: 'Swiss Alps',
        Description: 'Adventure awaits in the majestic mountains with world-class skiing and hiking.',
      }
    ],
    message: 'Destinations retrieved successfully',
  };
  
  res.status(200).json(response);
}); 