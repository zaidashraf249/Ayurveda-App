export interface DoctorDTO {
  id: string;
  firstName: string;
  lastName: string;
  profileImage: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  consultationFee: number;
  aboutText: string;
  qualifications: string[];
  languages: string[];
  slots?: string[];
}

export interface SlotDTO {
  slotId: string;
  startTime: string; 
  endTime: string;
  isAvailable: boolean;
  isExpired: boolean;
}

export interface BookingDTO {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  doctorImage: string;
  slotDate: string;
  slotTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  consultationFee: number;
  paymentStatus: 'PAID' | 'UNPAID';
  symptomsNote?: string;
  meetLink?: string;
}
