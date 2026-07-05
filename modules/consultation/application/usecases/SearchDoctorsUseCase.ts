import { DoctorRepository, Doctor } from '../../domain';

export class SearchDoctorsUseCase {
  constructor(private readonly repository: DoctorRepository) {}

  async execute(query: string): Promise<Doctor[]> {
    const doctors = await this.repository.getDoctors();
    const lowerQuery = query.toLowerCase();
    return doctors.filter(
      (d) =>
        d.name.toLowerCase().includes(lowerQuery) ||
        d.specialty.toLowerCase().includes(lowerQuery)
    );
  }
}
