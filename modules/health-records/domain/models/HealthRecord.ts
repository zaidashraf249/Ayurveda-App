export type RecordType = 'PRESCRIPTION' | 'LAB_REPORT' | 'CLINICAL_NOTE' | 'VACCINATION';

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: 'PDF' | 'IMAGE';
  size: number;
}

export interface HealthRecord {
  id: string;
  patientId: string;
  doctorId?: string;
  doctorName?: string;
  title: string;
  description: string;
  type: RecordType;
  date: Date;
  attachments: Attachment[];
}
