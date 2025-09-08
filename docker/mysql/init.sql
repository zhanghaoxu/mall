-- 创建数据库
CREATE DATABASE IF NOT EXISTS mall_user CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS mall_product CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS mall_order CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS mall_payment CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 创建用户并授权
CREATE USER IF NOT EXISTS 'mall'@'%' IDENTIFIED BY 'mall123';
GRANT ALL PRIVILEGES ON mall_user.* TO 'mall'@'%';
GRANT ALL PRIVILEGES ON mall_product.* TO 'mall'@'%';
GRANT ALL PRIVILEGES ON mall_order.* TO 'mall'@'%';
GRANT ALL PRIVILEGES ON mall_payment.* TO 'mall'@'%';
FLUSH PRIVILEGES;