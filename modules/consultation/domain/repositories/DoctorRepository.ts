import { Doctor, Slot } from '../index';

export interface DoctorRepository {
  getDoctors(): Promise<Doctor[]>;
  getDoctorById(id: string): Promise<Doctor>;
  getDoctorSlots(doctorId: string): Promise<Slot[]>;
}
