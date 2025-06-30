export interface User {
  id: string;
  username: string;
  email: string;
  password: string; // This should be hashed in the database
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN'
}

export interface UserCreateInput {
  username: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface UserUpdateInput {
  username?: string;
  email?: string;
  password?: string;
  role?: UserRole;
}

export interface UserLoginInput {
  email: string;
  password: string;
}

export interface UserAuthResponse {
  user: Omit<User, 'password'>;
  token: string;
}