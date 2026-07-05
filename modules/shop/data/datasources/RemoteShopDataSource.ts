import { ShopDataSource } from './ShopDataSource';
import { ProductsResponseDTO, ProductDTO, CategoryDTO } from '../dto/ProductDTO';
import { BaseApiService } from '../../../../core/api/services/BaseApiService';
import { dummyJsonClient } from '../../../../core/api/client/apiClient';

export class RemoteShopDataSource extends BaseApiService implements ShopDataSource {
  constructor() {
    super(dummyJsonClient);
  }

  async getProducts(limit = 30, skip = 0): Promise<ProductsResponseDTO> {
    return this.get<ProductsResponseDTO>('/products', { params: { limit, skip } });
  }

  async getProductDetails(id: number): Promise<ProductDTO> {
    return this.get<ProductDTO>(`/products/${id}`);
  }

  async getCategories(): Promise<CategoryDTO[] | string[]> {
    return this.get<CategoryDTO[] | string[]>('/products/categories');
  }

  async getProductsByCategory(category: string, limit = 30, skip = 0): Promise<ProductsResponseDTO> {
    return this.get<ProductsResponseDTO>(`/products/category/${category}`, { params: { limit, skip } });
  }

  async searchProducts(query: string, limit = 30, skip = 0): Promise<ProductsResponseDTO> {
    return this.get<ProductsResponseDTO>('/products/search', { params: { q: query, limit, skip } });
  }
}
