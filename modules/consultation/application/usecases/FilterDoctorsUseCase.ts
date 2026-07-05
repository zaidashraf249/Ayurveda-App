import { DoctorRepository, Doctor } from '../../domain';

export class FilterDoctorsUseCase {
  constructor(private readonly repository: DoctorRepository) {}

  async execute(specialty?: string, minRating?: number): Promise<Doctor[]> {
    let doctors = await this.repository.getDoctors();
    
    if (specialty) {
      doctors = doctors.filter((d) => d.specialty === specialty);
    }
    
    if (minRating) {
      doctors = doctors.filter((d) => d.rating >= minRating);
    }
    
    return doctors;
  }
}
