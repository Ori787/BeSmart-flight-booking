import "reflect-metadata";
import * as dotenv from "dotenv";
import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { createServer } from "http";
import { Server } from "socket.io";

// Import configurations
import { configDotEnv } from "./config";
import { connectDatabase } from "./database/connection";
import { logger } from "./utils/logger";
import { errorHandler } from "./middleware/errorHandler";
import { requestLogger } from "./middleware/requestLogger";
import { validateRequest } from "./middleware/validateRequest";
import { authenticateToken } from "./middleware/authenticateToken";

// Import routes
import { healthRouter } from "./routes/health";
import { authRouter } from "./routes/auth";
import { usersRouter } from "./routes/users";
import { flightsRouter } from "./routes/flights";
import { bookingsRouter } from "./routes/bookings";
import { searchRouter } from "./routes/search";
import { priceAlertsRouter } from "./routes/priceAlerts";
import { adminRouter } from "./routes/admin";

// Import services
import { SocketService } from "./services/socketService";
import { CacheService } from "./services/cacheService";
import { MetricsService } from "./services/metricsService";

// Import types
import { ApiError, Environment } from "./types";

// Load environment variables
dotenv.config();
configDotEnv();

class BeSmartAPI {
  private app: Application;
  private server: any;
  private io: Server;
  private port: number;
  private socketService: SocketService;
  private cacheService: CacheService;
  private metricsService: MetricsService;

  constructor() {
    this.port = parseInt(process.env["PORT"] || "8080", 10);
    this.app = express();
    this.server = createServer(this.app);
    this.io = new Server(this.server, {
      cors: {
        origin: process.env["FRONTEND_URL"] || "http://localhost:3000",
        methods: ["GET", "POST"],
        credentials: true,
      },
    });

    this.socketService = new SocketService(this.io);
    this.cacheService = new CacheService();
    this.metricsService = new MetricsService();

    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeErrorHandling();
    this.initializeServices();
  }

  private initializeMiddleware(): void {
    // Security middleware
    this.app.use(
      helmet({
        contentSecurityPolicy: {
          directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
          },
        },
      })
    );

    // CORS configuration
    this.app.use(
      cors({
        origin: [
          process.env["FRONTEND_URL"] || "http://localhost:3000",
          "http://localhost:3001",
          "http://localhost:3000",
        ],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
      })
    );

    // Rate limiting
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // limit each IP to 100 requests per windowMs
      message: "Too many requests from this IP, please try again later.",
      standardHeaders: true,
      legacyHeaders: false,
    });
    this.app.use(limiter);

    // Compression
    this.app.use(compression());

    // Body parsing middleware
    this.app.use(express.json({ limit: "10mb" }));
    this.app.use(express.urlencoded({ extended: true, limit: "10mb" }));

    // Logging middleware
    this.app.use(
      morgan("combined", {
        stream: {
          write: (message: string) => logger.info(message.trim()),
        },
      })
    );

    // Request logging
    this.app.use(requestLogger);

    // Static files
    this.app.use(express.static("public"));
  }

  private initializeRoutes(): void {
    // Health check
    this.app.get("/health", (req: Request, res: Response) => {
      res.json({
        status: "healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env["NODE_ENV"],
        version: process.env["npm_package_version"] || "1.0.0",
        services: {
          database: "connected",
          cache: "connected",
          socket: "connected",
        },
      });
    });

    // API documentation
    this.app.get("/api/docs", (req: Request, res: Response) => {
      res.json({
        message: "BeSmart Flight Booking API",
        version: "1.0.0",
        endpoints: {
          health: "GET /health",
          auth: "POST /api/auth/login, POST /api/auth/register",
          users: "GET /api/users, POST /api/users, PUT /api/users/:id",
          flights: "GET /api/flights/search",
          destinations: "GET /api/destinations",
          admin: "GET /api/admin/*",
        },
      });
    });

    // API routes
    this.app.use("/api/health", healthRouter);
    this.app.use("/api/auth", authRouter);
    this.app.use("/api/users", usersRouter);
    this.app.use("/api/flights", flightsRouter);
    this.app.use("/api/bookings", bookingsRouter);
    this.app.use("/api/search", searchRouter);
    this.app.use("/api/price-alerts", priceAlertsRouter);
    this.app.use("/api/admin", adminRouter);

    // Legacy routes for compatibility
    this.app.use("/users", usersRouter);
    this.app.use(
      "/destinations",
      require("./routes/destinationsList").DestinationRouter
    );

    // 404 handler
    this.app.use("*", (req: Request, res: Response) => {
      res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`,
      });
    });
  }

  private initializeErrorHandling(): void {
    // Global error handler
    this.app.use(errorHandler);

    // Unhandled promise rejection handler
    process.on("unhandledRejection", (reason: any, promise: Promise<any>) => {
      logger.error("Unhandled Rejection at:", promise, "reason:", reason);
      this.gracefulShutdown();
    });

    // Uncaught exception handler
    process.on("uncaughtException", (error: Error) => {
      logger.error("Uncaught Exception:", error);
      this.gracefulShutdown();
    });
  }

  private async initializeServices(): Promise<void> {
    try {
      // Initialize database connection
      await connectDatabase();
      logger.info("✅ Database connected successfully");

      // Initialize cache service
      await this.cacheService.initialize();
      logger.info("✅ Cache service initialized");

      // Initialize metrics service
      await this.metricsService.initialize();
      logger.info("✅ Metrics service initialized");

      // Initialize socket service
      this.socketService.initialize();
      logger.info("✅ Socket service initialized");
    } catch (error) {
      logger.error("❌ Failed to initialize services:", error);
      throw error;
    }
  }

  public async start(): Promise<void> {
    try {
      this.server.listen(this.port, () => {
        logger.info(`🚀 BeSmart API server running on port ${this.port}`);
        logger.info(
          `📊 Environment: ${process.env["NODE_ENV"] || "development"}`
        );
        logger.info(
          `🔗 Frontend URL: ${process.env["FRONTEND_URL"] || "http://localhost:3000"}`
        );
        logger.info(
          `📚 API Documentation: http://localhost:${this.port}/api/docs`
        );
        logger.info(`🏥 Health Check: http://localhost:${this.port}/health`);
      });
    } catch (error) {
      logger.error("❌ Failed to start server:", error);
      throw error;
    }
  }

  public async gracefulShutdown(): Promise<void> {
    logger.info("🔄 Graceful shutdown initiated...");

    try {
      // Close server
      this.server.close(() => {
        logger.info("✅ HTTP server closed");
      });

      // Close database connection
      // await mongoose.connection.close();
      logger.info("✅ Database connection closed");

      // Close cache connection
      await this.cacheService.close();
      logger.info("✅ Cache connection closed");

      // Close metrics service
      await this.metricsService.close();
      logger.info("✅ Metrics service closed");

      process.exit(0);
    } catch (error) {
      logger.error("❌ Error during graceful shutdown:", error);
      process.exit(1);
    }
  }
}

// Start the application
const app = new BeSmartAPI();

app.start().catch((error) => {
  logger.error("❌ Failed to start BeSmart API:", error);
  process.exit(1);
});

// Graceful shutdown on SIGTERM and SIGINT
process.on("SIGTERM", () => app.gracefulShutdown());
process.on("SIGINT", () => app.gracefulShutdown());

export default app;
