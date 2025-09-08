import { Controller, All, Inject, Config } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import axios from 'axios';
import { ApiResponse } from '@mall/shared-types';

@Controller('/')
export class ProxyController {
  @Config('services')
  services: Record<string, string>;

  @All('/user/*')
  async proxyUser(ctx: Context) {
    return this.proxyRequest(ctx, this.services.user);
  }

  @All('/product/*')
  async proxyProduct(ctx: Context) {
    return this.proxyRequest(ctx, this.services.product);
  }

  @All('/order/*')
  async proxyOrder(ctx: Context) {
    return this.proxyRequest(ctx, this.services.order);
  }

  @All('/payment/*')
  async proxyPayment(ctx: Context) {
    return this.proxyRequest(ctx, this.services.payment);
  }

  private async proxyRequest(ctx: Context, targetUrl: string): Promise<ApiResponse> {
    try {
      const url = ctx.path.replace('/api', '');
      const fullUrl = `${targetUrl}/api${url}`;
      
      const response = await axios({
        method: ctx.method as any,
        url: fullUrl,
        data: ctx.request.body,
        params: ctx.query,
        headers: {
          ...ctx.headers,
          host: undefined, // 移除host头
        },
        timeout: 10000,
      });

      ctx.status = response.status;
      return response.data;
    } catch (error) {
      console.error('Proxy request failed:', error);
      
      if (error.response) {
        ctx.status = error.response.status;
        return error.response.data;
      }
      
      ctx.status = 500;
      return {
        code: 500,
        message: '服务暂时不可用',
        timestamp: Date.now(),
      };
    }
  }
}