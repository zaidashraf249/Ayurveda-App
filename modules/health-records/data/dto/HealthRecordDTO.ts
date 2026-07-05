export interface AttachmentDTO {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface HealthRecordDTO {
  id: string;
  patientId: string;
  doctorId?: string;
  doctorName?: string;
  title: string;
  description: string;
  type: string;
  date: string;
  attachments: AttachmentDTO[];
}
