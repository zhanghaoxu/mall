import { Controller, Post, Get, Put, Body, Param, Query, Inject } from '@midwayjs/core';
import { Validate } from '@midwayjs/validate';
import { UserService } from '../service/user.service';
import { 
  RegisterRequest, 
  LoginRequest, 
  UpdateUserRequest, 
  ChangePasswordRequest,
  ApiResponse 
} from '@mall/shared-types';

@Controller('/users')
export class UserController {
  @Inject()
  userService: UserService;

  @Post('/register')
  @Validate()
  async register(@Body() registerData: RegisterRequest): Promise<ApiResponse> {
    try {
      const user = await this.userService.register(registerData);
      return {
        code: 200,
        message: '注册成功',
        data: user,
        timestamp: Date.now()
      };
    } catch (error) {
      return {
        code: 400,
        message: error.message,
        timestamp: Date.now()
      };
    }
  }

  @Post('/login')
  @Validate()
  async login(@Body() loginData: LoginRequest): Promise<ApiResponse> {
    try {
      const result = await this.userService.login(loginData);
      return {
        code: 200,
        message: '登录成功',
        data: result,
        timestamp: Date.now()
      };
    } catch (error) {
      return {
        code: 400,
        message: error.message,
        timestamp: Date.now()
      };
    }
  }

  @Get('/:id')
  async getUserById(@Param('id') id: string): Promise<ApiResponse> {
    try {
      const user = await this.userService.getUserById(id);
      if (!user) {
        return {
          code: 404,
          message: '用户不存在',
          timestamp: Date.now()
        };
      }
      return {
        code: 200,
        message: '获取成功',
        data: user,
        timestamp: Date.now()
      };
    } catch (error) {
      return {
        code: 500,
        message: error.message,
        timestamp: Date.now()
      };
    }
  }

  @Put('/:id')
  @Validate()
  async updateUser(
    @Param('id') id: string,
    @Body() updateData: UpdateUserRequest
  ): Promise<ApiResponse> {
    try {
      const user = await this.userService.updateUser(id, updateData);
      return {
        code: 200,
        message: '更新成功',
        data: user,
        timestamp: Date.now()
      };
    } catch (error) {
      return {
        code: 400,
        message: error.message,
        timestamp: Date.now()
      };
    }
  }

  @Put('/:id/password')
  @Validate()
  async changePassword(
    @Param('id') id: string,
    @Body() changePasswordData: ChangePasswordRequest
  ): Promise<ApiResponse> {
    try {
      await this.userService.changePassword(id, changePasswordData);
      return {
        code: 200,
        message: '密码修改成功',
        timestamp: Date.now()
      };
    } catch (error) {
      return {
        code: 400,
        message: error.message,
        timestamp: Date.now()
      };
    }
  }

  @Get('/')
  async getUserList(
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 10
  ): Promise<ApiResponse> {
    try {
      const result = await this.userService.getUserList(page, pageSize);
      return {
        code: 200,
        message: '获取成功',
        data: result,
        timestamp: Date.now()
      };
    } catch (error) {
      return {
        code: 500,
        message: error.message,
        timestamp: Date.now()
      };
    }
  }
}