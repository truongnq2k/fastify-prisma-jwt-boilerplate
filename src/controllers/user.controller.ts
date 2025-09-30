import bcrypt from "bcryptjs";
import { FastifyReply, FastifyRequest } from "fastify";

import { signToken } from "@/middleware/auth";
import {
  createUser,
  deleteUser,
  findAllUsers,
  findUserByEmail,
  findUserById,
  updateUser,
} from "@/services/user.service";
import { ICreateUserDto, IUpdateUserDto } from "@/types/user";
import { errorResponse, successResponse } from "@/utils/response";


export class UserController {
  // Đăng ký
  async signup(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = await createUser(request.body as ICreateUserDto);
      return reply
        .status(201)
        .send(successResponse(user, "User registered successfully"));
    } catch (error) {
      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to register user",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }

  // Đăng nhập
  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { email, password } = request.body as {
        email: string;
        password: string;
      };
      const user = await findUserByEmail(email);
      if (!user) {
        return reply
          .status(401)
          .send(errorResponse("Invalid credentials", "User not found"));
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return reply
          .status(401)
          .send(errorResponse("Invalid credentials", "Wrong password"));
      }
      const token = signToken({ userId: user.id, role: user.role, email: user.email });
      return reply.status(200).send(
        successResponse(
          {
            token,
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
            },
          },
          "Login successful"
        )
      );
    } catch (error) {
      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to login",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }
  async create(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = await createUser(request.body as ICreateUserDto);

      return reply
        .status(201)
        .send(successResponse(user, "User created successfully"));
    } catch (error) {
      console.error("Controller error creating user:", error);

      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to create user",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }

  async findAll(request: FastifyRequest, reply: FastifyReply) {
    try {
      const users = await findAllUsers();

      return reply
        .status(200)
        .send(successResponse(users, "Users retrieved successfully"));
    } catch (error) {
      console.error("Controller error fetching users:", error);

      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to fetch users",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }

  async findById(request: FastifyRequest, reply: FastifyReply) {
    try {
      const id = parseInt((request.params as any).id);

      if (isNaN(id)) {
        return reply
          .status(400)
          .send(errorResponse("Invalid user ID", "ID must be a number"));
      }

      const user = await findUserById(id);

      if (!user) {
        return reply
          .status(404)
          .send(
            errorResponse("User not found", `User with ID ${id} does not exist`)
          );
      }

      return reply
        .status(200)
        .send(successResponse(user, "User retrieved successfully"));
    } catch (error) {
      console.error("Controller error fetching user:", error);

      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to fetch user",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    try {
      const id = parseInt((request.params as any).id);

      if (isNaN(id)) {
        return reply
          .status(400)
          .send(errorResponse("Invalid user ID", "ID must be a number"));
      }

      const user = await updateUser(id, request.body as IUpdateUserDto);

      return reply
        .status(200)
        .send(successResponse(user, "User updated successfully"));
    } catch (error) {
      console.error("Controller error updating user:", error);

      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to update user",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    try {
      const id = parseInt((request.params as any).id);

      if (isNaN(id)) {
        return reply
          .status(400)
          .send(errorResponse("Invalid user ID", "ID must be a number"));
      }

      const user = await deleteUser(id);

      return reply
        .status(200)
        .send(successResponse(user, "User deleted successfully"));
    } catch (error) {
      console.error("Controller error deleting user:", error);

      return reply
        .status(500)
        .send(
          errorResponse(
            "Failed to delete user",
            error instanceof Error ? error.message : "Unknown error"
          )
        );
    }
  }
}
