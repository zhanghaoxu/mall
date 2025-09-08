import { Provide, Inject } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/orm';
import { Repository } from 'typeorm';
import { RedisService } from '@midwayjs/redis';
import { JwtService } from '@midwayjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserEntity } from '../entity/user.entity';
import { 
  RegisterRequest, 
  LoginRequest, 
  LoginResponse, 
  UpdateUserRequest, 
  ChangePasswordRequest,
  User,
  Status 
} from '@mall/shared-types';

@Provide()
export class UserService {
  @InjectEntityModel(UserEntity)
  userRepository: Repository<UserEntity>;

  @Inject()
  redisService: RedisService;

  @Inject()
  jwtService: JwtService;

  async register(registerData: RegisterRequest): Promise<User> {
    // 检查用户名是否已存在
    const existingUser = await this.userRepository.findOne({
      where: [
        { username: registerData.username },
        { email: registerData.email }
      ]
    });

    if (existingUser) {
      throw new Error('用户名或邮箱已存在');
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(registerData.password, 10);

    // 创建用户
    const user = this.userRepository.create({
      ...registerData,
      password: hashedPassword,
    });

    const savedUser = await this.userRepository.save(user);
    
    // 移除密码字段
    const { password, ...userWithoutPassword } = savedUser;
    return userWithoutPassword as User;
  }

  async login(loginData: LoginRequest): Promise<LoginResponse> {
    // 查找用户
    const user = await this.userRepository.findOne({
      where: { username: loginData.username }
    });

    if (!user) {
      throw new Error('用户名或密码错误');
    }

    if (user.status !== Status.ACTIVE) {
      throw new Error('账户已被禁用');
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(loginData.password, user.password);
    if (!isPasswordValid) {
      throw new Error('用户名或密码错误');
    }

    // 更新最后登录时间
    await this.userRepository.update(user.id, { lastLoginAt: new Date() });

    // 生成JWT token
    const payload = { userId: user.id, username: user.username, role: user.role };
    const token = await this.jwtService.sign(payload);
    const refreshToken = await this.jwtService.sign(payload, { expiresIn: '30d' });

    // 缓存用户信息
    await this.redisService.setex(`user:${user.id}`, 3600 * 24 * 7, JSON.stringify(user));

    const { password, ...userWithoutPassword } = user;
    return {
      user: userWithoutPassword as User,
      token,
      refreshToken,
      expiresIn: 7 * 24 * 3600 // 7天
    };
  }

  async getUserById(id: string): Promise<User | null> {
    // 先从缓存获取
    const cachedUser = await this.redisService.get(`user:${id}`);
    if (cachedUser) {
      const user = JSON.parse(cachedUser);
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword as User;
    }

    // 从数据库获取
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      return null;
    }

    // 缓存用户信息
    await this.redisService.setex(`user:${id}`, 3600 * 24, JSON.stringify(user));

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
  }

  async updateUser(id: string, updateData: UpdateUserRequest): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new Error('用户不存在');
    }

    await this.userRepository.update(id, updateData);
    
    // 清除缓存
    await this.redisService.del(`user:${id}`);

    const updatedUser = await this.userRepository.findOne({ where: { id } });
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword as User;
  }

  async changePassword(id: string, changePasswordData: ChangePasswordRequest): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new Error('用户不存在');
    }

    // 验证旧密码
    const isOldPasswordValid = await bcrypt.compare(changePasswordData.oldPassword, user.password);
    if (!isOldPasswordValid) {
      throw new Error('原密码错误');
    }

    // 加密新密码
    const hashedNewPassword = await bcrypt.hash(changePasswordData.newPassword, 10);

    // 更新密码
    await this.userRepository.update(id, { password: hashedNewPassword });

    // 清除缓存
    await this.redisService.del(`user:${id}`);
  }

  async getUserList(page: number = 1, pageSize: number = 10) {
    const [users, total] = await this.userRepository.findAndCount({
      skip: (page - 1) * pageSize,
      take: pageSize,
      order: { createdAt: 'DESC' }
    });

    const usersWithoutPassword = users.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    return {
      list: usersWithoutPassword,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }
}