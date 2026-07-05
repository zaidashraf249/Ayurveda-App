import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { cancelBookingUseCase } from '../di';
import { Booking, Slot } from '../../domain';

export const useCancelBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ booking, slot }: { booking: Booking; slot: Slot }) =>
      cancelBookingUseCase.execute(booking, slot),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.consultation.bookings() });
      queryClient.invalidateQueries({ queryKey: queryKeys.consultation.slots(variables.booking.doctorId) });
    },
  });
};
