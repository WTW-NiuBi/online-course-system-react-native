import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import { useUserStore } from '@store/userStore';

type GlobalWithEnv = typeof globalThis & {
  API_BASE_URL?: string;
};

const API_BASE_URL = (globalThis as GlobalWithEnv).API_BASE_URL ?? 'https://api.placeholder.dev';

const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useUserStore.getState().authToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const { refreshAuthToken, reset } = useUserStore.getState();
    if (error.response?.status === 401) {
      try {
        await refreshAuthToken();
        return client(error.config as InternalAxiosRequestConfig);
      } catch (refreshError) {
        reset();
      }
    }
    return Promise.reject(error);
  },
);

export { client as apiClient };

