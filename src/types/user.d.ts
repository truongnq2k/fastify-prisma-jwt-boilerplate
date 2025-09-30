export interface ICreateUserDto {
  email: string;
  password: string;
  name: string;
}

export interface IUpdateUserDto {
  email?: string;
  name?: string;
}

export interface IUserWithoutPassword {
  id: number;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  role: "ADMIN" | "USER";
}
