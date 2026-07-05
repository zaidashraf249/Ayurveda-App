import { HealthRecordsRepository } from '../../domain/repositories/HealthRecordsRepository';
import { HealthRecord } from '../../domain/models/HealthRecord';

export class GetHealthRecordsUseCase {
  constructor(private repository: HealthRecordsRepository) {}

  async execute(patientId: string): Promise<HealthRecord[]> {
    return this.repository.getRecordsForPatient(patientId);
  }
}
