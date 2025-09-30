import "dotenv/config";
import fastify from "fastify";
import fastifyCors from "@fastify/cors";
import { userRoutes } from "./routes/user.routes";
import { getMachineId } from "./utils/machine.util";

const server = fastify({
  logger: {
    level: "info",
  },
});

// Enable CORS
const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(",")
  : [
    "http://localhost:9999",
    "http://127.0.0.1:9999",
    "http://localhost:5500",
    "http://127.0.0.1:5500",
  ];

server.register(fastifyCors, {
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-api-key"],
  credentials: true,
});

// Add prefix for all routes
const apiPrefix = "/api";

// Register user routes
server.register(userRoutes, { prefix: apiPrefix });

// Health check endpoint
server.get("/health", async (request, reply) => {
  return {
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  };
});

// Error handler
server.setErrorHandler((error, request, reply) => {
  server.log.error(error);

  reply.status(500).send({
    success: false,
    message: "Internal Server Error",
    error: error.message,
  });
});

// Start server
const start = async () => {
  try {
    const port = Number(process.env.PORT) || 9999;
    const host = process.env.HOST || "localhost";

    await server.listen({
      port,
      host,
    });

    const mid = await getMachineId();

    console.log(`MACHINE ID: ${mid}`);
    console.log(`🚀 Server is running on http://${host}:${port}`);
    console.log(`📊 Health check: http://${host}:${port}/health`);
    console.log(`👥 User API: http://${host}:${port}/api/users`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();

["SIGINT", "SIGTERM"].forEach((signal) => {
  process.on(signal, async () => {
    try {
      await server.close();
      console.log(`Fastify server closed on ${signal}`);
      process.exit(0);
    } catch (err) {
      console.error("Error closing server:", err);
      process.exit(1);
    }
  });
});
