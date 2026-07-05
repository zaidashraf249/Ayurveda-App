import { BookingRepository, Booking } from '../../domain';

export class GetUpcomingBookingsUseCase {
  constructor(private readonly repository: BookingRepository) {}

  async execute(userId: string): Promise<Booking[]> {
    const bookings = await this.repository.getBookings();
    
    // For local mock, we assume 'CONFIRMED' status are upcoming.
    // In reality, we'd also join with Slot to verify startTime > now.
    return bookings.filter(b => b.userId === userId && b.status === 'CONFIRMED');
  }
}
