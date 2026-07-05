import { DoctorRepository } from '../../domain/repositories/DoctorRepository';
import { Doctor, Slot } from '../../domain';
import { ConsultationDataSource } from '../ConsultationDataSource';
import { doctorMapper, slotMapper } from '../mappers';

export class DoctorRepositoryImpl implements DoctorRepository {
  constructor(private readonly dataSource: ConsultationDataSource) {}

  async getDoctors(): Promise<Doctor[]> {
    const dtos = await this.dataSource.getDoctors();
    return dtos.map(doctorMapper.toDomain);
  }

  async getDoctorById(id: string): Promise<Doctor> {
    const dto = await this.dataSource.getDoctorById(id);
    return doctorMapper.toDomain(dto);
  }

  async getDoctorSlots(doctorId: string): Promise<Slot[]> {
    const dtos = await this.dataSource.getDoctorSlots(doctorId);
    return dtos.map(slotMapper.toDomain);
  }
}
