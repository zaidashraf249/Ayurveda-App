import { ShopRepository } from '../../domain/repositories/ShopRepository';
import { Product } from '../../domain/models/Product';
import { PaginatedResponse } from '../../../../core/api/models';

export class GetProductsByCategoryUseCase {
  constructor(private shopRepository: ShopRepository) {}

  async execute(category: string, limit?: number, skip?: number): Promise<PaginatedResponse<Product>> {
    return this.shopRepository.getProductsByCategory(category, limit, skip);
  }
}
