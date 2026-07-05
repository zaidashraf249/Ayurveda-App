import { useQuery } from '@tanstack/react-query';
import { getProductsUseCase } from '../../../shop/application/di';
import { dummyJsonClient } from '../../../../core/api/client/apiClient';

export const useDashboardData = () => {
  return useQuery({
    queryKey: ['dashboardData'],
    queryFn: async () => {
      // Fetch 5 products for Featured Essentials
      const productsResponse = await getProductsUseCase.execute(5, 0);
      
      // Fetch a random user for Upcoming Consultation
      const userResponse = await dummyJsonClient.get('/users/1');

      return {
        products: productsResponse.data,
        doctor: userResponse.data,
      };
    },
  });
};
