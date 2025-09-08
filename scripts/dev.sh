#!/bin/bash

# 商城系统开发环境启动脚本

echo "🚀 启动商城系统开发环境..."

# 检查pnpm是否安装
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm未安装，请先安装pnpm: npm install -g pnpm"
    exit 1
fi

# 安装依赖
echo "📦 安装依赖..."
pnpm install

# 启动基础服务 (MySQL, Redis)
echo "🐳 启动基础服务..."
docker-compose up -d mysql redis

# 等待数据库启动
echo "⏳ 等待数据库启动..."
sleep 10

echo "✅ 开发环境准备完成！"
echo ""
echo "📋 手动启动服务："
echo "  1. 用户服务: cd apps/user-service && pnpm dev"
echo "  2. 商品服务: cd apps/product-service && pnpm dev"
echo "  3. 订单服务: cd apps/order-service && pnpm dev"
echo "  4. 支付服务: cd apps/payment-service && pnpm dev"
echo "  5. API网关: cd apps/gateway && pnpm dev"
echo "  6. Web前端: cd apps/web-app && pnpm dev"
echo ""
echo "🌐 访问地址："
echo "  - Web前端: http://localhost:12000"
echo "  - API网关: http://localhost:8000"