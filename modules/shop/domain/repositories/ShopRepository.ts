import { Product, Category } from '../models/Product';
import { PaginatedResponse } from '../../../../core/api/models';

export interface ShopRepository {
  getProducts(limit?: number, skip?: number): Promise<PaginatedResponse<Product>>;
  getProductDetails(id: number): Promise<Product>;
  getCategories(): Promise<Category[]>;
  getProductsByCategory(category: string, limit?: number, skip?: number): Promise<PaginatedResponse<Product>>;
  searchProducts(query: string, limit?: number, skip?: number): Promise<PaginatedResponse<Product>>;
}
