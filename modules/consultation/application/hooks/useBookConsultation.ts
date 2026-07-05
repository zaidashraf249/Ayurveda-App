import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { bookConsultationUseCase } from '../di';
import { Booking } from '../../domain';

export const useBookConsultation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: Omit<Booking, 'appointmentId' | 'status'>) =>
      bookConsultationUseCase.execute(params),
    onMutate: async (newBookingParams) => {
      // Optimistic update (skip for brevity in mock or just invalidate later)
    },
    onError: (err, newBookingParams, context) => {
      // Rollback logic
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.consultation.slots(variables.doctorId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.consultation.bookings() });
    },
  });
};

