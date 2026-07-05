export const API_CONFIG = {
  // DummyJSON is used for Authentication and Shop
  DUMMY_JSON_BASE_URL: 'https://dummyjson.com',
  
  // MockAPI is used for Consultation and Health Records (Replace with actual MockAPI project URL)
  MOCK_API_BASE_URL: 'https://mockapi.io/projects/your_project_id',
  
  TIMEOUT: 15000,
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
  },
  SHOP: {
    PRODUCTS: '/products',
    PRODUCT_DETAILS: (id: string) => `/products/${id}`,
    CATEGORIES: '/products/categories',
    SEARCH: '/products/search',
  },
  CONSULTATION: {
    DOCTORS: '/doctors',
    BOOKINGS: '/bookings',
    SLOTS: '/slots',
  },
  HEALTH_RECORDS: {
    RECORDS: '/health-records',
  },
};
