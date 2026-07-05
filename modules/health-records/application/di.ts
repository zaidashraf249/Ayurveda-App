import { MockHealthRecordsDataSource } from '../data/datasources/HealthRecordsDataSource';
import { HealthRecordsRepositoryImpl } from '../data/repositories/HealthRecordsRepositoryImpl';
import { GetHealthRecordsUseCase } from './usecases/GetHealthRecordsUseCase';

const healthRecordsDataSource = new MockHealthRecordsDataSource();
const healthRecordsRepository = new HealthRecordsRepositoryImpl(healthRecordsDataSource);

export const getHealthRecordsUseCase = new GetHealthRecordsUseCase(healthRecordsRepository);
