import { ConsultationDataSource } from './ConsultationDataSource';
import { DoctorDTO, SlotDTO, BookingDTO } from './dto';
import doctorsData from '../../../assets/mock/doctors.json';
import availabilityData from '../../../assets/mock/availability.json';
import appointmentsData from '../../../assets/mock/appointments.json';

export class LocalConsultationDataSource implements ConsultationDataSource {
  
  async getDoctors(): Promise<DoctorDTO[]> {
    return Promise.resolve(doctorsData as DoctorDTO[]);
  }

  async getDoctorById(id: string): Promise<DoctorDTO> {
    const doctor = (doctorsData as DoctorDTO[]).find((d) => d.id === id);
    if (!doctor) throw new Error('Doctor not found');
    return Promise.resolve(doctor);
  }

  async getDoctorSlots(doctorId: string): Promise<SlotDTO[]> {
    // For simplicity, just return slots for the first available day for this doctor
    const doctorAvailability = (availabilityData as any[]).find((a) => a.doctorId === doctorId);
    if (!doctorAvailability) return Promise.resolve([]);
    
    // Inject the date into the slot so we can use it, or just return the slots
    // We can just return slots
    return Promise.resolve(doctorAvailability.slots as SlotDTO[]);
  }

  async getBookings(): Promise<BookingDTO[]> {
    return Promise.resolve(appointmentsData as BookingDTO[]);
  }

  async bookSlot(bookingData: Omit<BookingDTO, 'appointmentId' | 'status'>): Promise<BookingDTO> {
    // Simulate Double Booking Conflict if user selects a slot that isn't available
    const doctorAvail = (availabilityData as any[]).find(a => a.doctorId === bookingData.doctorId && a.date === bookingData.slotDate);
    if (doctorAvail) {
       const slot = doctorAvail.slots.find((s: any) => s.startTime === bookingData.slotTime);
       if (slot && !slot.isAvailable) {
           return Promise.reject(new Error('409 Conflict: This slot has just been booked by someone else.'));
       }
    }

    const newBooking: BookingDTO = {
      ...bookingData,
      appointmentId: `APT-${Math.random().toString(36).substring(7)}`,
      status: 'CONFIRMED',
      meetLink: 'https://meet.google.com/mock-link',
    };
    return Promise.resolve(newBooking);
  }

  async cancelBooking(_bookingId: string): Promise<void> {
    return Promise.resolve();
  }
}
