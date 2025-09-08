import { Bootstrap } from '@midwayjs/bootstrap';
import { Application } from '@midwayjs/koa';
import { join } from 'path';

// 启动应用
Bootstrap
  .configure({
    appDir: join(__dirname, '../'),
    globalConfig: {
      keys: 'mall-user-service-keys',
    }
  })
  .run();