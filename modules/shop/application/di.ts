import { RemoteShopDataSource } from '../data/datasources/RemoteShopDataSource';
import { ShopRepositoryImpl } from '../data/repositories/ShopRepositoryImpl';
import { GetProductsUseCase } from './usecases/GetProductsUseCase';
import { GetProductDetailsUseCase } from './usecases/GetProductDetailsUseCase';
import { GetCategoriesUseCase } from './usecases/GetCategoriesUseCase';
import { GetProductsByCategoryUseCase } from './usecases/GetProductsByCategoryUseCase';
import { SearchProductsUseCase } from './usecases/SearchProductsUseCase';

// Data Source
const shopDataSource = new RemoteShopDataSource();

// Repository
const shopRepository = new ShopRepositoryImpl(shopDataSource);

// Use Cases
export const getProductsUseCase = new GetProductsUseCase(shopRepository);
export const getProductDetailsUseCase = new GetProductDetailsUseCase(shopRepository);
export const getCategoriesUseCase = new GetCategoriesUseCase(shopRepository);
export const getProductsByCategoryUseCase = new GetProductsByCategoryUseCase(shopRepository);
export const searchProductsUseCase = new SearchProductsUseCase(shopRepository);
