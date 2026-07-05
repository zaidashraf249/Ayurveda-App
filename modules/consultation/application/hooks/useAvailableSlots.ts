import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { getAvailableSlotsUseCase } from '../di';

export const useAvailableSlots = (doctorId: string) => {
  return useQuery({
    queryKey: queryKeys.consultation.slots(doctorId),
    queryFn: () => getAvailableSlotsUseCase.execute(doctorId),
    enabled: !!doctorId,
  });
};
