import { ShopRepository } from '../../domain/repositories/ShopRepository';
import { Category } from '../../domain/models/Product';

export class GetCategoriesUseCase {
  constructor(private shopRepository: ShopRepository) {}

  async execute(): Promise<Category[]> {
    return this.shopRepository.getCategories();
  }
}
