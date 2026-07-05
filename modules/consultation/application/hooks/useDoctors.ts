import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { getDoctorsUseCase } from '../di';

export const useDoctors = () => {
  return useQuery({
    queryKey: queryKeys.consultation.doctors(),
    queryFn: () => getDoctorsUseCase.execute(),
  });
};
