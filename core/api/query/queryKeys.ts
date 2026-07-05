export const queryKeys = {
  auth: {
    session: ['auth', 'session'] as const,
  },
  shop: {
    all: ['shop'] as const,
    products: () => [...queryKeys.shop.all, 'products'] as const,
    product: (id: number | string) => [...queryKeys.shop.products(), String(id)] as const,
    categories: () => [...queryKeys.shop.all, 'categories'] as const,
    search: (query: string) => [...queryKeys.shop.products(), { search: query }] as const,
  },
  consultation: {
    all: ['consultation'] as const,
    doctors: () => [...queryKeys.consultation.all, 'doctors'] as const,
    bookings: () => [...queryKeys.consultation.all, 'bookings'] as const,
    slots: (doctorId: string) => [...queryKeys.consultation.all, 'slots', doctorId] as const,
  },
  healthRecords: {
    all: ['healthRecords'] as const,
    records: () => [...queryKeys.healthRecords.all, 'records'] as const,
  },
};
