import { ShopRepository } from '../../domain/repositories/ShopRepository';
import { Product } from '../../domain/models/Product';
import { PaginatedResponse } from '../../../../core/api/models';

export class SearchProductsUseCase {
  constructor(private shopRepository: ShopRepository) {}

  async execute(query: string, limit?: number, skip?: number): Promise<PaginatedResponse<Product>> {
    return this.shopRepository.searchProducts(query, limit, skip);
  }
}
