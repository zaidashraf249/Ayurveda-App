import { Product, Category } from '../../domain/models/Product';
import { ProductDTO, CategoryDTO } from '../dto/ProductDTO';

export class ProductMapper {
  static toDomain(dto: ProductDTO): Product {
    return {
      id: dto.id,
      title: dto.title,
      description: dto.description,
      price: dto.price,
      discountPercentage: dto.discountPercentage,
      rating: dto.rating,
      stock: dto.stock,
      brand: dto.brand,
      category: dto.category,
      thumbnail: dto.thumbnail,
      images: dto.images,
    };
  }

  static categoryToDomain(dto: CategoryDTO | string): Category {
    if (typeof dto === 'string') {
      return {
        slug: dto,
        name: dto,
        url: '',
      };
    }
    return {
      slug: dto.slug,
      name: dto.name,
      url: dto.url,
    };
  }
}
