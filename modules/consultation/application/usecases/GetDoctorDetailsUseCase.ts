import { DoctorRepository, Doctor } from '../../domain';

export class GetDoctorDetailsUseCase {
  constructor(private readonly repository: DoctorRepository) {}

  async execute(id: string): Promise<Doctor> {
    return this.repository.getDoctorById(id);
  }
}
