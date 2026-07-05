import { ProductDTO, ProductsResponseDTO, CategoryDTO } from '../dto/ProductDTO';

export interface ShopDataSource {
  getProducts(limit?: number, skip?: number): Promise<ProductsResponseDTO>;
  getProductDetails(id: number): Promise<ProductDTO>;
  getCategories(): Promise<CategoryDTO[] | string[]>;
  getProductsByCategory(category: string, limit?: number, skip?: number): Promise<ProductsResponseDTO>;
  searchProducts(query: string, limit?: number, skip?: number): Promise<ProductsResponseDTO>;
}
