import { BaseEntity, Status } from './common';

// 商品分类
export interface Category extends BaseEntity {
  name: string;
  description?: string;
  parentId?: string;
  level: number;
  sort: number;
  status: Status;
}

// 商品规格
export interface ProductSpec {
  name: string;
  value: string;
}

// 商品SKU
export interface ProductSku extends BaseEntity {
  productId: string;
  skuCode: string;
  specs: ProductSpec[];
  price: number;
  originalPrice?: number;
  stock: number;
  image?: string;
  status: Status;
}

// 商品实体
export interface Product extends BaseEntity {
  name: string;
  description?: string;
  categoryId: string;
  brand?: string;
  images: string[];
  price: number;
  originalPrice?: number;
  stock: number;
  sales: number;
  rating: number;
  reviewCount: number;
  status: Status;
  isHot: boolean;
  isNew: boolean;
  isRecommend: boolean;
  skus?: ProductSku[];
  category?: Category;
}

// 商品搜索参数
export interface ProductSearchParams {
  keyword?: string;
  categoryId?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  isHot?: boolean;
  isNew?: boolean;
  isRecommend?: boolean;
  sortBy?: 'price' | 'sales' | 'rating' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

// 创建商品请求
export interface CreateProductRequest {
  name: string;
  description?: string;
  categoryId: string;
  brand?: string;
  images: string[];
  price: number;
  originalPrice?: number;
  stock: number;
  isHot?: boolean;
  isNew?: boolean;
  isRecommend?: boolean;
  skus?: Omit<ProductSku, 'id' | 'productId' | 'createdAt' | 'updatedAt'>[];
}

// 更新商品请求
export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  status?: Status;
}