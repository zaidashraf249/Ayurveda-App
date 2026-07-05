import { DoctorRepositoryImpl } from '../../../../modules/consultation/data/repositories/DoctorRepositoryImpl';
import { ConsultationDataSource } from '../../../../modules/consultation/data/ConsultationDataSource';

describe('DoctorRepositoryImpl', () => {
  let mockDataSource: jest.Mocked<ConsultationDataSource>;
  let repository: DoctorRepositoryImpl;

  beforeEach(() => {
    mockDataSource = {
      getDoctors: jest.fn(),
      getDoctorById: jest.fn(),
      getDoctorSlots: jest.fn(),
      getBookings: jest.fn(),
      bookSlot: jest.fn(),
      cancelBooking: jest.fn(),
    };
    repository = new DoctorRepositoryImpl(mockDataSource);
  });

  it('calls getDoctors from data source', async () => {
    mockDataSource.getDoctors.mockResolvedValue([]);
    const doctors = await repository.getDoctors();
    expect(doctors).toEqual([]);
    expect(mockDataSource.getDoctors).toHaveBeenCalled();
  });
});
