import { ShopRepository } from '../../domain/repositories/ShopRepository';
import { Product } from '../../domain/models/Product';

export class GetProductDetailsUseCase {
  constructor(private shopRepository: ShopRepository) {}

  async execute(id: number): Promise<Product> {
    return this.shopRepository.getProductDetails(id);
  }
}
