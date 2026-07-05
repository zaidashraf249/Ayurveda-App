import axios, { AxiosInstance, AxiosError } from 'axios';
import { API_CONFIG } from '../../../config/api';
// We'll use MMKV for token storage eventually, but for now we just prepare the interceptor

const createClient = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use(
    (config) => {
      // Logic to inject token if available
      return config;
    },
    (error) => Promise.reject(error)
  );

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      // Global error handling, logging, token refresh logic
      return Promise.reject(error);
    }
  );

  return client;
};

export const dummyJsonClient = createClient(API_CONFIG.DUMMY_JSON_BASE_URL);
export const mockApiClient = createClient(API_CONFIG.MOCK_API_BASE_URL);
