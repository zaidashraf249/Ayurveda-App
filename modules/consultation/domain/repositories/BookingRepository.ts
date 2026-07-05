import { Booking } from '../index';

export interface BookingRepository {
  getBookings(): Promise<Booking[]>;
  bookSlot(booking: Omit<Booking, 'appointmentId' | 'status'>): Promise<Booking>;
  cancelBooking(bookingId: string): Promise<void>;
}
