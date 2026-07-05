import { BookingRepository, Booking, Slot, ConsultationBusinessRules } from '../../domain';

export class CancelBookingUseCase {
  constructor(private readonly repository: BookingRepository) {}

  async execute(booking: Booking, slot: Slot): Promise<void> {
    // Business rule: Can only cancel if > 2 hours prior
    if (!ConsultationBusinessRules.canCancelBooking(booking, slot)) {
      throw new Error('Cannot cancel booking within 2 hours of the slot time.');
    }

    await this.repository.cancelBooking(booking.id);
  }
}
