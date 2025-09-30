import { ICreateUserDto, IUpdateUserDto, IUserWithoutPassword } from "@/types/user";
import { prisma } from "@/utils/prisma";
import { User } from "@prisma/client";
import bcrypt from "bcryptjs";

export const createUser = async (userData: ICreateUserDto): Promise<User> => {
  try {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await prisma.user.create({
      data: {
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        role: "USER",
      },
    });

    return user;
  } catch (error) {
    console.error("Có lỗi trong createUser:", error);
    throw new Error("Tạo người dùng thất bại");
  }
};

export const findAllUsers = async (): Promise<IUserWithoutPassword[]> => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        role: true,
      },
    });

    return users;
  } catch (error) {
    console.error("Có lỗi trong findAllUsers:", error);
    throw new Error("Lấy danh sách người dùng thất bại");
  }
};

export const findUserById = async (id: number): Promise<IUserWithoutPassword | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        role: true,
      },
    });

    return user;
  } catch (error) {
    console.error("Có lỗi trong findUserById:", error);
    throw new Error("Lấy thông tin người dùng thất bại");
  }
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    return user;
  } catch (error) {
    console.error("Có lỗi trong findUserByEmail:", error);
    throw new Error("Tìm người dùng bằng email thất bại");
  }
};

export const updateUser = async (
  id: number,
  userData: IUpdateUserDto
): Promise<IUserWithoutPassword> => {
  try {
    const user = await prisma.user.update({
      where: { id },
      data: userData,
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        role: true,
      },
    });

    return user;
  } catch (error) {
    console.error("Có lỗi trong updateUser:", error);
    throw new Error("Cập nhật người dùng thất bại");
  }
};

export const deleteUser = async (id: number): Promise<User> => {
  try {
    const user = await prisma.user.delete({
      where: { id },
    });

    return user;
  } catch (error) {
    console.error("Có lỗi trong deleteUser:", error);
    throw new Error("Xóa người dùng thất bại");
  }
};
