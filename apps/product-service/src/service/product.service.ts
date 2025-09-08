import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/orm';
import { Repository, Like } from 'typeorm';
import { ProductEntity } from '../entity/product.entity';
import { CategoryEntity } from '../entity/category.entity';
import { ProductSkuEntity } from '../entity/product-sku.entity';
import { 
  CreateProductRequest, 
  UpdateProductRequest, 
  ProductSearchParams,
  Product,
  Status 
} from '@mall/shared-types';

@Provide()
export class ProductService {
  @InjectEntityModel(ProductEntity)
  productRepository: Repository<ProductEntity>;

  @InjectEntityModel(CategoryEntity)
  categoryRepository: Repository<CategoryEntity>;

  @InjectEntityModel(ProductSkuEntity)
  skuRepository: Repository<ProductSkuEntity>;

  async createProduct(productData: CreateProductRequest): Promise<Product> {
    // 检查分类是否存在
    const category = await this.categoryRepository.findOne({
      where: { id: productData.categoryId }
    });
    if (!category) {
      throw new Error('商品分类不存在');
    }

    const product = this.productRepository.create(productData);
    const savedProduct = await this.productRepository.save(product);

    // 创建SKU
    if (productData.skus && productData.skus.length > 0) {
      const skus = productData.skus.map(sku => ({
        ...sku,
        productId: savedProduct.id
      }));
      await this.skuRepository.save(skus);
    }

    return this.getProductById(savedProduct.id);
  }

  async getProductById(id: string): Promise<Product | null> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category', 'skus']
    });
    return product as Product;
  }

  async updateProduct(id: string, updateData: UpdateProductRequest): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });
    if (!product) {
      throw new Error('商品不存在');
    }

    await this.productRepository.update(id, updateData);
    return this.getProductById(id);
  }

  async deleteProduct(id: string): Promise<void> {
    await this.productRepository.update(id, { status: Status.DELETED });
  }

  async searchProducts(params: ProductSearchParams, page: number = 1, pageSize: number = 10) {
    const queryBuilder = this.productRepository.createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.skus', 'skus')
      .where('product.status = :status', { status: Status.ACTIVE });

    if (params.keyword) {
      queryBuilder.andWhere('product.name LIKE :keyword', { keyword: `%${params.keyword}%` });
    }

    if (params.categoryId) {
      queryBuilder.andWhere('product.categoryId = :categoryId', { categoryId: params.categoryId });
    }

    if (params.brand) {
      queryBuilder.andWhere('product.brand = :brand', { brand: params.brand });
    }

    if (params.minPrice) {
      queryBuilder.andWhere('product.price >= :minPrice', { minPrice: params.minPrice });
    }

    if (params.maxPrice) {
      queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice: params.maxPrice });
    }

    if (params.isHot) {
      queryBuilder.andWhere('product.isHot = :isHot', { isHot: params.isHot });
    }

    if (params.isNew) {
      queryBuilder.andWhere('product.isNew = :isNew', { isNew: params.isNew });
    }

    if (params.isRecommend) {
      queryBuilder.andWhere('product.isRecommend = :isRecommend', { isRecommend: params.isRecommend });
    }

    // 排序
    const sortBy = params.sortBy || 'createdAt';
    const sortOrder = params.sortOrder || 'desc';
    queryBuilder.orderBy(`product.${sortBy}`, sortOrder.toUpperCase() as 'ASC' | 'DESC');

    // 分页
    queryBuilder.skip((page - 1) * pageSize).take(pageSize);

    const [products, total] = await queryBuilder.getManyAndCount();

    return {
      list: products,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    };
  }

  async getCategories(): Promise<CategoryEntity[]> {
    return this.categoryRepository.find({
      where: { status: Status.ACTIVE },
      order: { sort: 'ASC', createdAt: 'DESC' }
    });
  }

  async createCategory(categoryData: Partial<CategoryEntity>): Promise<CategoryEntity> {
    const category = this.categoryRepository.create(categoryData);
    return this.categoryRepository.save(category);
  }
}