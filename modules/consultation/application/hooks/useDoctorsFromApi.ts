import { useQuery } from '@tanstack/react-query';
import { dummyJsonClient } from '../../../../core/api/client/apiClient';

export const useDoctorsFromApi = (limit = 10, skip = 0) => {
  return useQuery({
    queryKey: ['api_doctors', limit, skip],
    queryFn: async () => {
      const response = await dummyJsonClient.get('/users', { params: { limit, skip } });
      return response.data.users.map((user: any) => ({
        id: user.id.toString(),
        name: `Dr. ${user.firstName} ${user.lastName}`,
        specialty: user.company?.title || 'Ayurvedic Consultant',
        experience: `${Math.floor(Math.random() * 20) + 1} Yrs`,
        rating: (Math.random() * 1 + 4).toFixed(1), // 4.0 to 5.0
        reviews: Math.floor(Math.random() * 1000) + 50,
        patients: `${Math.floor(Math.random() * 20) + 5}k+`,
        fee: Math.floor(Math.random() * 500) + 500, // 500 to 1000
        imageUrl: user.image,
        about: `Dr. ${user.lastName} is an expert in holistic medicine.`,
        expertise: ['Gut Health', 'Stress Management', 'Immunity'],
      }));
    },
  });
};
