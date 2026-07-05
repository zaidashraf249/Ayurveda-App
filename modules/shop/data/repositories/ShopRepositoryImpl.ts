import { ShopRepository } from '../../domain/repositories/ShopRepository';
import { Product, Category } from '../../domain/models/Product';
import { ShopDataSource } from '../datasources/ShopDataSource';
import { ProductMapper } from '../mappers/ProductMapper';
import { PaginatedResponse } from '../../../../core/api/models';

export class ShopRepositoryImpl implements ShopRepository {
  constructor(private dataSource: ShopDataSource) {}

  async getProducts(limit?: number, skip?: number): Promise<PaginatedResponse<Product>> {
    const dto = await this.dataSource.getProducts(limit, skip);
    return {
      data: dto.products.map(ProductMapper.toDomain),
      total: dto.total,
      skip: dto.skip,
      limit: dto.limit,
    };
  }

  async getProductDetails(id: number): Promise<Product> {
    const dto = await this.dataSource.getProductDetails(id);
    return ProductMapper.toDomain(dto);
  }

  async getCategories(): Promise<Category[]> {
    const dtoList = await this.dataSource.getCategories();
    return dtoList.map(ProductMapper.categoryToDomain);
  }

  async getProductsByCategory(category: string, limit?: number, skip?: number): Promise<PaginatedResponse<Product>> {
    const dto = await this.dataSource.getProductsByCategory(category, limit, skip);
    return {
      data: dto.products.map(ProductMapper.toDomain),
      total: dto.total,
      skip: dto.skip,
      limit: dto.limit,
    };
  }

  async searchProducts(query: string, limit?: number, skip?: number): Promise<PaginatedResponse<Product>> {
    const dto = await this.dataSource.searchProducts(query, limit, skip);
    return {
      data: dto.products.map(ProductMapper.toDomain),
      total: dto.total,
      skip: dto.skip,
      limit: dto.limit,
    };
  }
}
