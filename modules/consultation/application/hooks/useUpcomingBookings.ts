import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { getUpcomingBookingsUseCase } from '../di';

export const useUpcomingBookings = (userId: string) => {
  return useQuery({
    queryKey: queryKeys.consultation.bookings(),
    queryFn: () => getUpcomingBookingsUseCase.execute(userId),
    enabled: !!userId,
  });
};
