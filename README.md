# 🛒 商城系统 (Mall System)

基于 MidwayJS + UmiJS 构建的现代化商城系统，采用微服务架构和 Monorepo 管理方式。

## 🏗️ 项目架构

```
mall/
├── packages/
│   └── shared-types/          # 共享类型定义
├── apps/
│   ├── user-service/          # 用户微服务 (端口: 7001)
│   ├── product-service/       # 商品微服务 (端口: 7002)
│   ├── order-service/         # 订单微服务 (端口: 7003)
│   ├── payment-service/       # 支付微服务 (端口: 7004)
│   ├── gateway/              # API网关 (端口: 8000)
│   ├── web-app/              # Web前端 (端口: 12000)
│   └── mobile-app/           # 移动端前端 (端口: 12001)
├── docker/                   # Docker配置
├── scripts/                  # 开发脚本
└── docker-compose.yml        # 容器编排
```

## 🚀 技术栈

### 后端
- **框架**: MidwayJS 3.x
- **数据库**: MySQL 8.0
- **缓存**: Redis 7.x
- **ORM**: TypeORM
- **认证**: JWT
- **架构**: 微服务 + API网关

### 前端
- **框架**: UmiJS 4.x
- **UI库**: Ant Design 5.x
- **状态管理**: Umi Model
- **构建工具**: Webpack 5
- **类型检查**: TypeScript

### 基础设施
- **容器化**: Docker + Docker Compose
- **包管理**: pnpm workspace
- **代码规范**: ESLint + Prettier

## 📦 核心功能

### 用户模块
- ✅ 用户注册/登录
- ✅ JWT认证
- ✅ 用户信息管理
- ✅ 密码加密存储

### 商品模块
- ✅ 商品管理 (CRUD)
- ✅ 商品分类
- ✅ 商品搜索/筛选
- ✅ 商品SKU管理
- ✅ 库存管理

### 订单模块
- 🚧 订单创建
- 🚧 订单状态管理
- 🚧 订单查询
- 🚧 订单统计

### 支付模块
- 🚧 支付接口集成
- 🚧 支付状态管理
- 🚧 退款处理

### 前端功能
- ✅ 响应式设计
- ✅ 商品展示
- ✅ 购物车
- ✅ 用户中心
- 🚧 订单管理
- 🚧 支付流程

## 🛠️ 快速开始

### 环境要求
- Node.js >= 18
- pnpm >= 8
- Docker & Docker Compose
- MySQL 8.0
- Redis 7.x

### 安装依赖
```bash
# 安装pnpm (如果未安装)
npm install -g pnpm

# 安装项目依赖
pnpm install
```

### 开发环境启动

#### 方式一：使用开发脚本 (推荐)
```bash
# 启动基础服务和准备环境
./scripts/dev.sh

# 然后在不同终端窗口启动各个服务
cd apps/user-service && pnpm dev      # 用户服务
cd apps/product-service && pnpm dev   # 商品服务
cd apps/gateway && pnpm dev           # API网关
cd apps/web-app && pnpm dev           # Web前端
```

#### 方式二：手动启动
```bash
# 1. 启动基础服务
docker-compose up -d mysql redis

# 2. 启动后端服务 (在不同终端)
cd apps/user-service && pnpm dev
cd apps/product-service && pnpm dev
cd apps/order-service && pnpm dev
cd apps/payment-service && pnpm dev
cd apps/gateway && pnpm dev

# 3. 启动前端服务
cd apps/web-app && pnpm dev
```

### 生产环境部署
```bash
# 构建并启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f
```

## 🌐 服务地址

| 服务 | 开发环境 | 生产环境 | 说明 |
|------|----------|----------|------|
| Web前端 | http://localhost:12000 | http://localhost:3000 | 商城Web端 |
| API网关 | http://localhost:8000 | http://localhost:8000 | 统一API入口 |
| 用户服务 | http://localhost:7001 | - | 用户相关API |
| 商品服务 | http://localhost:7002 | - | 商品相关API |
| 订单服务 | http://localhost:7003 | - | 订单相关API |
| 支付服务 | http://localhost:7004 | - | 支付相关API |

## 📚 API文档

### 用户服务 API
```
POST /api/user/register    # 用户注册
POST /api/user/login       # 用户登录
GET  /api/user/profile     # 获取用户信息
PUT  /api/user/profile     # 更新用户信息
```

### 商品服务 API
```
GET    /api/product/list      # 商品列表
GET    /api/product/:id       # 商品详情
POST   /api/product/search    # 商品搜索
GET    /api/product/category  # 商品分类
```

## 🔧 开发指南

### 添加新的微服务
1. 在 `apps/` 目录下创建新服务目录
2. 复制现有服务的基础结构
3. 更新 `docker-compose.yml` 添加新服务
4. 在网关中添加路由配置

### 数据库迁移
```bash
# 进入具体服务目录
cd apps/user-service

# 生成迁移文件
pnpm typeorm migration:generate -n MigrationName

# 运行迁移
pnpm typeorm migration:run
```

### 代码规范
```bash
# 代码检查
pnpm lint

# 代码格式化
pnpm format

# 类型检查
pnpm type-check
```

## 🐳 Docker 命令

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 停止服务
docker-compose down

# 查看日志
docker-compose logs -f [service-name]

# 重启服务
docker-compose restart [service-name]
```

## 📝 项目状态

- ✅ **已完成**: Monorepo架构、用户服务、商品服务、API网关、Web前端基础
- 🚧 **进行中**: 订单服务、支付服务、移动端前端
- 📋 **计划中**: 管理后台、数据统计、消息推送

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如有问题或建议，请提交 Issue 或联系项目维护者。

---

⭐ 如果这个项目对你有帮助，请给个 Star！