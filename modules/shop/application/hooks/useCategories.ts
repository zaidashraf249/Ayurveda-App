import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { getCategoriesUseCase } from '../di';

export const useCategories = () => {
  return useQuery({
    queryKey: queryKeys.shop.categories(),
    queryFn: () => getCategoriesUseCase.execute(),
  });
};
