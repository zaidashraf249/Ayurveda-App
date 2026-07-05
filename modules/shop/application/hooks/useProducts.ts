import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import productsMock from '../../../../assets/mock/products-final.json';
import { Product } from '../../domain/models/Product';

export const useProducts = (category?: string, searchQuery?: string) => {
  return useInfiniteQuery({
    queryKey: searchQuery ? queryKeys.shop.search(searchQuery) : 
              category ? [...queryKeys.shop.products(), { category }] : 
              queryKeys.shop.products(),
    queryFn: async ({ pageParam = 0 }) => {
      const limit = 10;
      let filteredProducts = productsMock as Product[];

      if (category) {
        filteredProducts = filteredProducts.filter(p => p.category === category);
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
          p.title.toLowerCase().includes(query) || 
          p.description.toLowerCase().includes(query)
        );
      }

      const total = filteredProducts.length;
      const data = filteredProducts.slice(pageParam, pageParam + limit);

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));

      return {
        data,
        total,
        skip: pageParam,
        limit
      };
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });
};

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
