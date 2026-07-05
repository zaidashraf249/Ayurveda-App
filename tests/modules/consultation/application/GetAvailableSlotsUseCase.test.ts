import { GetAvailableSlotsUseCase } from '../../../../modules/consultation/application/usecases/GetAvailableSlotsUseCase';
import { DoctorRepository } from '../../../../modules/consultation/domain';

describe('GetAvailableSlotsUseCase', () => {
  let mockRepo: jest.Mocked<DoctorRepository>;
  let useCase: GetAvailableSlotsUseCase;

  beforeEach(() => {
    mockRepo = {
      getDoctors: jest.fn(),
      getDoctorById: jest.fn(),
      getDoctorSlots: jest.fn(),
    };
    useCase = new GetAvailableSlotsUseCase(mockRepo);
  });

  it('filters out unavailable slots', async () => {
    const futureTime = new Date(Date.now() + 100000);
    mockRepo.getDoctorSlots.mockResolvedValue([
      { id: '1', doctorId: 'doc-1', startTime: futureTime, endTime: futureTime, isAvailable: true },
      { id: '2', doctorId: 'doc-1', startTime: futureTime, endTime: futureTime, isAvailable: false },
    ]);

    const slots = await useCase.execute('doc-1');
    expect(slots.length).toBe(1);
    expect(slots[0].id).toBe('1');
  });
});
