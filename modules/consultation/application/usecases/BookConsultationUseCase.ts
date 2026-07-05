import { BookingRepository, Booking, Slot, ConsultationBusinessRules } from '../../domain';

export class BookConsultationUseCase {
  constructor(private readonly repository: BookingRepository) {}

  async execute(bookingData: Omit<Booking, 'appointmentId' | 'status'>): Promise<Booking> {
    const existingBookings = await this.repository.getBookings();
    
    // Business rule: Double booking prevention
    if (!ConsultationBusinessRules.canBookSlot(bookingData.doctorId, bookingData.slotTime, bookingData.slotDate, existingBookings)) {
      throw new Error('Slot is no longer available or double booked.');
    }

    return this.repository.bookSlot(bookingData);
  }
}
