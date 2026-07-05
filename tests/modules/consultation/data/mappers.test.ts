import { doctorMapper } from '../../../../modules/consultation/data/mappers';
import { DoctorDTO } from '../../../../modules/consultation/data/dto';

describe('Consultation Mappers', () => {
  it('doctorMapper correctly maps DTO to Domain', () => {
    const dto: DoctorDTO = {
      id: 'doc-1',
      name: 'Test Doctor',
      specialty: 'Test',
      experienceYears: 5,
      rating: 4.0,
      reviewCount: 10,
      imageUrl: '',
      about: '',
      consultationFee: 500,
      languages: ['English'],
      isOnline: true
    };
    const domain = doctorMapper.toDomain(dto);
    expect(domain.id).toBe('doc-1');
    expect(domain.name).toBe('Test Doctor');
  });
});
