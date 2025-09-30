import { FastifyInstance } from "fastify";
import { UserController } from "../controllers/user.controller";
import { authMiddleware, requireRole } from "../middleware/auth";

export async function userRoutes(fastify: FastifyInstance) {
  const userController = new UserController();

  // Đăng ký
  fastify.post("/signup", userController.signup);

  // Đăng nhập
  fastify.post("/login", userController.login);

  // Get all users - GET /api/users
  fastify.get(
    "/users",
    { preHandler: [authMiddleware, requireRole("ADMIN")] },
    userController.findAll
  );

  // Get user by ID - GET /api/users/:id
  fastify.get(
    "/users/:id",
    {
      schema: {
        params: {
          type: "object",
          required: ["id"],
          properties: {
            id: { type: "string" },
          },
        },
      },
      preHandler: [authMiddleware, requireRole("ADMIN")],
    },
    userController.findById
  );

  // Update user - PUT /api/users/:id
  fastify.put(
    "/users/:id",
    {
      schema: {
        params: {
          type: "object",
          required: ["id"],
          properties: {
            id: { type: "string" },
          },
        },
        body: {
          type: "object",
          properties: {
            email: { type: "string", format: "email" },
            name: { type: "string", minLength: 2 },
          },
        },
      },
      preHandler: [authMiddleware, requireRole("ADMIN")],
    },
    userController.update
  );

  // Delete user - DELETE /api/users/:id
  fastify.delete(
    "/users/:id",
    {
      schema: {
        params: {
          type: "object",
          required: ["id"],
          properties: {
            id: { type: "string" },
          },
        },
      },
      preHandler: [authMiddleware, requireRole("ADMIN")],
    },
    userController.delete
  );
}
