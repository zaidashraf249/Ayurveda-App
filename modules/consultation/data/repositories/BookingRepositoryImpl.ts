import { BookingRepository } from '../../domain/repositories/BookingRepository';
import { Booking } from '../../domain';
import { ConsultationDataSource } from '../ConsultationDataSource';
import { bookingMapper } from '../mappers';

export class BookingRepositoryImpl implements BookingRepository {
  constructor(private readonly dataSource: ConsultationDataSource) {}

  async getBookings(): Promise<Booking[]> {
    const dtos = await this.dataSource.getBookings();
    return dtos.map(bookingMapper.toDomain);
  }

  async bookSlot(booking: Omit<Booking, 'appointmentId' | 'status'>): Promise<Booking> {
    const dto = await this.dataSource.bookSlot(booking);
    return bookingMapper.toDomain(dto);
  }

  async cancelBooking(bookingId: string): Promise<void> {
    await this.dataSource.cancelBooking(bookingId);
  }
}
