import { Server } from 'socket.io';
import { logger } from '../utils/logger';

export class SocketService {
  private io: Server;

  constructor(io: Server) {
    this.io = io;
  }

  initialize(): void {
    this.io.on('connection', (socket) => {
      logger.info('Client connected', { socketId: socket.id });

      // Handle user authentication
      socket.on('authenticate', (data) => {
        // TODO: Implement JWT verification
        logger.debug('Socket authentication', { socketId: socket.id, data });
      });

      // Handle flight search
      socket.on('search_flights', (data) => {
        logger.debug('Flight search request', { socketId: socket.id, data });
        // TODO: Implement flight search
      });

      // Handle price alerts
      socket.on('subscribe_price_alert', (data) => {
        logger.debug('Price alert subscription', { socketId: socket.id, data });
        // TODO: Implement price alert subscription
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        logger.info('Client disconnected', { socketId: socket.id });
      });
    });

    logger.info('Socket service initialized');
  }

  // Broadcast to all connected clients
  broadcast(event: string, data: any): void {
    this.io.emit(event, data);
    logger.debug('Broadcast sent', { event, data });
  }

  // Send to specific room
  sendToRoom(room: string, event: string, data: any): void {
    this.io.to(room).emit(event, data);
    logger.debug('Room message sent', { room, event, data });
  }

  // Send to specific user
  sendToUser(userId: string, event: string, data: any): void {
    this.io.to(`user_${userId}`).emit(event, data);
    logger.debug('User message sent', { userId, event, data });
  }
} 