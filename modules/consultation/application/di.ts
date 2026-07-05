import { LocalConsultationDataSource } from '../data/LocalConsultationDataSource';
import { DoctorRepositoryImpl } from '../data/repositories/DoctorRepositoryImpl';
import { BookingRepositoryImpl } from '../data/repositories/BookingRepositoryImpl';
import {
  GetDoctorsUseCase,
  GetDoctorDetailsUseCase,
  SearchDoctorsUseCase,
  FilterDoctorsUseCase,
  GetAvailableSlotsUseCase,
  BookConsultationUseCase,
  CancelBookingUseCase,
  GetUpcomingBookingsUseCase,
} from './usecases';

// Simple DI Container
const dataSource = new LocalConsultationDataSource();

export const doctorRepository = new DoctorRepositoryImpl(dataSource);
export const bookingRepository = new BookingRepositoryImpl(dataSource);

export const getDoctorsUseCase = new GetDoctorsUseCase(doctorRepository);
export const getDoctorDetailsUseCase = new GetDoctorDetailsUseCase(doctorRepository);
export const searchDoctorsUseCase = new SearchDoctorsUseCase(doctorRepository);
export const filterDoctorsUseCase = new FilterDoctorsUseCase(doctorRepository);
export const getAvailableSlotsUseCase = new GetAvailableSlotsUseCase(doctorRepository);

export const bookConsultationUseCase = new BookConsultationUseCase(bookingRepository);
export const cancelBookingUseCase = new CancelBookingUseCase(bookingRepository);
export const getUpcomingBookingsUseCase = new GetUpcomingBookingsUseCase(bookingRepository);
