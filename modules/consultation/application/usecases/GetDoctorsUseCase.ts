import { DoctorRepository, Doctor } from '../../domain';

export class GetDoctorsUseCase {
  constructor(private readonly repository: DoctorRepository) {}

  async execute(): Promise<Doctor[]> {
    return this.repository.getDoctors();
  }
}
