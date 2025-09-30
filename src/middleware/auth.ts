import { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { errorResponse } from "@/utils/response";

const JWT_SECRET = process.env.JWT_SECRET || "tradingsystem";
const HEADER_KEY = process.env.X_HEADER_KEY || "tradingsystem-header-key";

export interface AuthPayload {
  userId: number;
  role: "ADMIN" | "USER";
  email: string;
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export async function authMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const authHeader = request.headers["authorization"];
    if (!authHeader) {
      return reply
        .status(401)
        .send(errorResponse("Missing Authorization header", "No authorization token provided"));
    }
    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload;
    request.user = decoded;
  } catch (error) {
    return reply
      .status(401)
      .send(errorResponse("Invalid or expired token", error instanceof Error ? error.message : "Token verification failed"));
  }
}

export function requireRole(role: "ADMIN" | "USER") {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (!request.user || request.user.role !== role) {
      return reply
        .status(403)
        .send(errorResponse("Forbidden: insufficient role", "User lacks required permissions"));
    }
  };
}

export async function headerKeyMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const headerKey = request.headers["x-api-key"];

  if (!headerKey) {
    return reply
      .status(401)
      .send(errorResponse("Missing X-API-KEY header", "API key is required for this endpoint"));
    }

  if (headerKey !== HEADER_KEY) {
    return reply.status(403).send(
      errorResponse("Invalid API key", "The provided API key is incorrect")
    );
  }
}
