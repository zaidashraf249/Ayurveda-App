import { DoctorRepository, Slot, ConsultationBusinessRules } from '../../domain';

export class GetAvailableSlotsUseCase {
  constructor(private readonly repository: DoctorRepository) {}

  async execute(doctorId: string): Promise<Slot[]> {
    const slots = await this.repository.getDoctorSlots(doctorId);
    // Apply business rule: Only return slots that are available and not expired
    return slots.filter(ConsultationBusinessRules.isSlotAvailable);
  }
}
