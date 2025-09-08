import { BaseEntity, Status } from './common';

// 用户角色
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MERCHANT = 'merchant'
}

// 用户性别
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other'
}

// 用户实体
export interface User extends BaseEntity {
  username: string;
  email: string;
  phone?: string;
  avatar?: string;
  nickname?: string;
  gender?: Gender;
  birthday?: Date;
  role: UserRole;
  status: Status;
  lastLoginAt?: Date;
}

// 用户注册请求
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  phone?: string;
  nickname?: string;
}

// 用户登录请求
export interface LoginRequest {
  username: string;
  password: string;
}

// 登录响应
export interface LoginResponse {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// 用户更新请求
export interface UpdateUserRequest {
  nickname?: string;
  avatar?: string;
  gender?: Gender;
  birthday?: Date;
  phone?: string;
}

// 修改密码请求
export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}