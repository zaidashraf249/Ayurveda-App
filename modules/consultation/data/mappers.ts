import { BaseMapper } from '../../../core/api/mappers/BaseMapper';
import { Doctor, Slot, Booking, BookingStatus } from '../domain';
import { DoctorDTO, SlotDTO, BookingDTO } from './dto';

export const doctorMapper: BaseMapper<DoctorDTO, Doctor> = {

  toDomain: (dto: DoctorDTO): Doctor => ({
    ...dto,
    aboutText: dto.aboutText,
    qualifications: dto.qualifications,
    languages: dto.languages,
    slots: dto.slots || []
  }),
  toDTO: (domain: Doctor): DoctorDTO => ({
    ...domain,
    id: domain.id,
  })
};

export const slotMapper: BaseMapper<SlotDTO, Slot> = {
  toDomain: (dto: SlotDTO): Slot => ({
    ...dto
  }),
  toDTO: (domain: Slot): SlotDTO => ({
    ...domain
  })
};

export const bookingMapper: BaseMapper<BookingDTO, Booking> = {
  toDomain: (dto: BookingDTO): Booking => ({
    ...dto,
    status: dto.status as BookingStatus,
  }),
  toDTO: (domain: Booking): BookingDTO => ({
    ...domain
  })
};
