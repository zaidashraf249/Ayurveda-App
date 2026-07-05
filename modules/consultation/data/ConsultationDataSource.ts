import { DoctorDTO, SlotDTO, BookingDTO } from './dto';

export interface ConsultationDataSource {
  getDoctors(): Promise<DoctorDTO[]>;
  getDoctorById(id: string): Promise<DoctorDTO>;
  getDoctorSlots(doctorId: string): Promise<SlotDTO[]>;
  getBookings(): Promise<BookingDTO[]>;
  bookSlot(booking: Omit<BookingDTO, 'appointmentId' | 'status'>): Promise<BookingDTO>;
  cancelBooking(bookingId: string): Promise<void>;
}
