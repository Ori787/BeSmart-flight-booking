import { createClient } from "redis";
import { logger } from "../utils/logger";
import { cacheConfig } from "../config";

export class CacheService {
  private client: any;
  private isConnected = false;

  async initialize(): Promise<void> {
    // Skip Redis for now - just log that cache is disabled
    logger.info("Cache service disabled (Redis not available)");
    this.isConnected = false;
  }

  async get(key: string): Promise<any> {
    if (!this.isConnected) {
      return null;
    }

    try {
      const value = await this.client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      logger.error("Cache get error:", error);
      return null;
    }
  }

  async set(
    key: string,
    value: any,
    ttl: number = cacheConfig.ttl.default
  ): Promise<void> {
    if (!this.isConnected) {
      return;
    }

    try {
      await this.client.setEx(key, ttl, JSON.stringify(value));
    } catch (error) {
      logger.error("Cache set error:", error);
    }
  }

  async del(key: string): Promise<void> {
    if (!this.isConnected) {
      return;
    }

    try {
      await this.client.del(key);
    } catch (error) {
      logger.error("Cache delete error:", error);
    }
  }

  async exists(key: string): Promise<boolean> {
    if (!this.isConnected) {
      return false;
    }

    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      logger.error("Cache exists error:", error);
      return false;
    }
  }

  async close(): Promise<void> {
    if (this.client && this.isConnected) {
      await this.client.quit();
      this.isConnected = false;
    }
  }
}
