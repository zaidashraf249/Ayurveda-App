import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../../core/api/query/queryKeys';
import { getHealthRecordsUseCase } from '../di';
import { HealthRecord } from '../../domain/models/HealthRecord';

export interface GroupedHealthRecords {
  title: string;
  data: HealthRecord[];
}

export const useHealthRecords = (patientId: string) => {
  return useQuery({
    queryKey: queryKeys.healthRecords.records(),
    queryFn: async () => {
      const records = await getHealthRecordsUseCase.execute(patientId);
      
      // Group records by Month Year (e.g. "March 2024")
      const grouped = records.reduce((acc, record) => {
        const date = new Date(record.date);
        const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
        
        if (!acc[monthYear]) {
          acc[monthYear] = [];
        }
        acc[monthYear].push(record);
        return acc;
      }, {} as Record<string, HealthRecord[]>);
      
      // Convert to SectionList format
      return Object.keys(grouped).map(key => ({
        title: key,
        data: grouped[key].sort((a, b) => b.date.getTime() - a.date.getTime()),
      }));
    },
  });
};
