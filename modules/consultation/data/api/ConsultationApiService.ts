import { BaseApiService } from '../../../../core/api/services/BaseApiService';
import { ConsultationDataSource } from '../ConsultationDataSource';
import { DoctorDTO, SlotDTO, BookingDTO } from '../dto';
import { AxiosInstance } from 'axios';

/**
 * Placeholder API Service.
 * Implements ConsultationDataSource but currently throws or acts as a pass-through
 * because Phase 3B requires using LocalMock as primary.
 */
export class ConsultationApiService extends BaseApiService implements ConsultationDataSource {
  
  constructor(client: AxiosInstance) {
    super(client);
  }

  async getDoctors(): Promise<DoctorDTO[]> {
    return this.client.get<DoctorDTO[]>('/doctors').then(res => res.data);
  }

  async getDoctorById(id: string): Promise<DoctorDTO> {
    return this.client.get<DoctorDTO>(`/doctors/${id}`).then(res => res.data);
  }

  async getDoctorSlots(doctorId: string): Promise<SlotDTO[]> {
    return this.client.get<SlotDTO[]>(`/slots?doctorId=${doctorId}`).then(res => res.data);
  }

  async getBookings(): Promise<BookingDTO[]> {
    return this.client.get<BookingDTO[]>('/bookings').then(res => res.data);
  }

  async bookSlot(booking: Omit<BookingDTO, 'id' | 'createdAt' | 'status'>): Promise<BookingDTO> {
    return this.client.post<BookingDTO>('/bookings', booking).then(res => res.data);
  }

  async cancelBooking(bookingId: string): Promise<void> {
    return this.client.put<void>(`/bookings/${bookingId}/cancel`).then(res => res.data);
  }
}
