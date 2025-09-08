FROM node:18-alpine AS builder

WORKDIR /app

# 复制package.json文件
COPY package.json pnpm-workspace.yaml ./
COPY packages/shared-types/package.json ./packages/shared-types/
COPY apps/web-app/package.json ./apps/web-app/

# 安装pnpm
RUN npm install -g pnpm

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY packages/shared-types ./packages/shared-types
COPY apps/web-app ./apps/web-app

# 构建共享类型
RUN cd packages/shared-types && pnpm build

# 构建Web应用
RUN cd apps/web-app && pnpm build

# 生产环境镜像
FROM nginx:alpine

# 复制构建产物
COPY --from=builder /app/apps/web-app/dist /usr/share/nginx/html

# 复制nginx配置
COPY apps/web-app/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]