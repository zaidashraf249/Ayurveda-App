import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import productsMock from '../../../../assets/mock/products.json';
import { Product } from '../../domain/models/Product';

export const useProductDetails = (id: number) => {
  return useQuery({
    queryKey: [...queryKeys.shop.products(), id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      const product = productsMock.find(p => p.id === id);
      if (!product) throw new Error("Product not found");
      return product as Product;
    }
  });
};
