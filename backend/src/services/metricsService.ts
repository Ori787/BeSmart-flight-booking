import { logger } from '../utils/logger';

export class MetricsService {
  private metrics: Map<string, number> = new Map();
  private isInitialized = false;

  async initialize(): Promise<void> {
    try {
      // Initialize basic metrics
      this.metrics.set('requests_total', 0);
      this.metrics.set('requests_success', 0);
      this.metrics.set('requests_error', 0);
      this.metrics.set('active_connections', 0);
      
      this.isInitialized = true;
      logger.info('Metrics service initialized');
    } catch (error) {
      logger.error('Failed to initialize metrics service:', error);
    }
  }

  incrementCounter(metric: string, value: number = 1): void {
    if (!this.isInitialized) return;

    const current = this.metrics.get(metric) || 0;
    this.metrics.set(metric, current + value);
  }

  setGauge(metric: string, value: number): void {
    if (!this.isInitialized) return;

    this.metrics.set(metric, value);
  }

  getMetric(metric: string): number {
    return this.metrics.get(metric) || 0;
  }

  getAllMetrics(): Record<string, number> {
    const result: Record<string, number> = {};
    this.metrics.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }

  recordRequest(success: boolean): void {
    this.incrementCounter('requests_total');
    if (success) {
      this.incrementCounter('requests_success');
    } else {
      this.incrementCounter('requests_error');
    }
  }

  recordConnection(connected: boolean): void {
    if (connected) {
      this.incrementCounter('active_connections');
    } else {
      this.incrementCounter('active_connections', -1);
    }
  }

  async close(): Promise<void> {
    this.isInitialized = false;
    logger.info('Metrics service closed');
  }
} 