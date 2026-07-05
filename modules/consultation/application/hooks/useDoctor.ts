import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { getDoctorDetailsUseCase } from '../di';

export const useDoctor = (id: string) => {
  return useQuery({
    queryKey: [...queryKeys.consultation.doctors(), id],
    queryFn: () => getDoctorDetailsUseCase.execute(id),
    enabled: !!id,
  });
};
