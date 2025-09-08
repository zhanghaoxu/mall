FROM node:18-alpine

WORKDIR /app

# 复制package.json文件
COPY package.json pnpm-workspace.yaml ./
COPY packages/shared-types/package.json ./packages/shared-types/
COPY apps/user-service/package.json ./apps/user-service/

# 安装pnpm
RUN npm install -g pnpm

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY packages/shared-types ./packages/shared-types
COPY apps/user-service ./apps/user-service

# 构建共享类型
RUN cd packages/shared-types && pnpm build

# 构建用户服务
RUN cd apps/user-service && pnpm build

EXPOSE 7001

CMD ["node", "apps/user-service/dist/bootstrap.js"]