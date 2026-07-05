import { ShopRepository } from '../../domain/repositories/ShopRepository';
import { Product } from '../../domain/models/Product';
import { PaginatedResponse } from '../../../../core/api/models';

export class GetProductsUseCase {
  constructor(private shopRepository: ShopRepository) {}

  async execute(limit?: number, skip?: number): Promise<PaginatedResponse<Product>> {
    return this.shopRepository.getProducts(limit, skip);
  }
}
