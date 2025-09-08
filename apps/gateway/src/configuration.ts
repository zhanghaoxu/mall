import { Configuration, App } from '@midwayjs/core';
import * as koa from '@midwayjs/koa';
import * as redis from '@midwayjs/redis';
import * as jwt from '@midwayjs/jwt';
import * as validate from '@midwayjs/validate';
import { join } from 'path';

@Configuration({
  imports: [
    koa,
    redis,
    jwt,
    validate
  ],
  importConfigs: [join(__dirname, './config')]
})
export class ContainerLifeCycle {
  @App()
  app: koa.Application;

  async onReady() {
    // 应用启动完成
    console.log('API Gateway started successfully');
  }
}