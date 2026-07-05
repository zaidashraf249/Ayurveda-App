import { HealthRecord, Attachment, RecordType } from '../../domain/models/HealthRecord';
import { HealthRecordDTO, AttachmentDTO } from '../dto/HealthRecordDTO';

export class HealthRecordMapper {
  static toDomain(dto: HealthRecordDTO): HealthRecord {
    return {
      id: dto.id,
      patientId: dto.patientId,
      doctorId: dto.doctorId,
      doctorName: dto.doctorName,
      title: dto.title,
      description: dto.description,
      type: dto.type as RecordType,
      date: new Date(dto.date),
      attachments: dto.attachments.map(HealthRecordMapper.attachmentToDomain),
    };
  }

  static attachmentToDomain(dto: AttachmentDTO): Attachment {
    return {
      id: dto.id,
      name: dto.name,
      url: dto.url,
      type: dto.type as 'PDF' | 'IMAGE',
      size: dto.size,
    };
  }
}
