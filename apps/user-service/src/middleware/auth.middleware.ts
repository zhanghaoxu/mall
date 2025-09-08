import { Middleware, IMiddleware } from '@midwayjs/core';
import { NextFunction, Context } from '@midwayjs/koa';
import { JwtService } from '@midwayjs/jwt';
import { Inject } from '@midwayjs/core';

@Middleware()
export class AuthMiddleware implements IMiddleware<Context, NextFunction> {
  @Inject()
  jwtService: JwtService;

  resolve() {
    return async (ctx: Context, next: NextFunction) => {
      // 跳过登录和注册接口
      if (ctx.path.includes('/login') || ctx.path.includes('/register')) {
        await next();
        return;
      }

      const token = ctx.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        ctx.status = 401;
        ctx.body = {
          code: 401,
          message: '未提供认证令牌',
          timestamp: Date.now()
        };
        return;
      }

      try {
        const payload = await this.jwtService.verify(token);
        ctx.state.user = payload;
        await next();
      } catch (error) {
        ctx.status = 401;
        ctx.body = {
          code: 401,
          message: '认证令牌无效',
          timestamp: Date.now()
        };
      }
    };
  }
}