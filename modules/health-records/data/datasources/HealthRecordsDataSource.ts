import { HealthRecordDTO } from '../dto/HealthRecordDTO';
import { MockApiResponse } from '../../../../core/api/models';
import mockData from '../../../../assets/mock/healthRecords.json';

export interface HealthRecordsDataSource {
  getRecordsForPatient(patientId: string): Promise<MockApiResponse<HealthRecordDTO>>;
}

export class MockHealthRecordsDataSource implements HealthRecordsDataSource {
  async getRecordsForPatient(patientId: string): Promise<MockApiResponse<HealthRecordDTO>> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(() => resolve(undefined), 800));
    
    const records = mockData.data.filter(r => r.patientId === patientId);
    return { data: records };
  }
}
