export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  profileImage: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  consultationFee: number;
  aboutText: string;
  qualifications: string[];
  languages: string[];
  slots?: string[];
}
