import axios from 'axios';
// In a real setup, we would read this from react-native-config
// import Config from 'react-native-config';

const baseURL = 'http://localhost:3000'; // Defaulting to dev for now

export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor for Auth
apiClient.interceptors.request.use(
  async (config) => {
    // Inject token here from secure storage later
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor for Errors & Retries
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle 401 token refresh logic here
    return Promise.reject(error);
  }
);
