import { HealthRecordsRepository } from '../../domain/repositories/HealthRecordsRepository';
import { HealthRecord } from '../../domain/models/HealthRecord';
import { HealthRecordsDataSource } from '../datasources/HealthRecordsDataSource';
import { HealthRecordMapper } from '../mappers/HealthRecordMapper';

export class HealthRecordsRepositoryImpl implements HealthRecordsRepository {
  constructor(private dataSource: HealthRecordsDataSource) {}

  async getRecordsForPatient(patientId: string): Promise<HealthRecord[]> {
    const response = await this.dataSource.getRecordsForPatient(patientId);
    return response.data.map(HealthRecordMapper.toDomain);
  }
}
