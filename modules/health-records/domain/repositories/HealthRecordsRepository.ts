import { HealthRecord } from '../models/HealthRecord';

export interface HealthRecordsRepository {
  getRecordsForPatient(patientId: string): Promise<HealthRecord[]>;
}
