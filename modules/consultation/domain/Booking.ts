export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export interface Booking {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  doctorImage: string;
  slotDate: string;
  slotTime: string;
  status: BookingStatus;
  consultationFee: number;
  paymentStatus: 'PAID' | 'UNPAID';
  symptomsNote?: string;
  meetLink?: string;
}
