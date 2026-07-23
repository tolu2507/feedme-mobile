import { authStore } from "@/lib/stores/auth-store";
import { userStore } from "@/lib/stores/user-store";
// import { queryClient } from "./client/queryClient";
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { router } from "expo-router";
import { queryClient } from "../client/queryClient";

// Temporary base URL until decided
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || "https://shopfeedme.com";

export type ApiError = {
  message: string;
  statusCode: number;
  errors?: Record<string, string>;
  data?: any;
};

type ApiResponse<T> = {
  data: T;
  message?: string;
  success: boolean;
};

export interface ApiConfig extends AxiosRequestConfig {
  withToken?: boolean;
}

class ApiService {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BASE_URL,
      timeout: 20000,
      headers: { "Content-Type": "application/json" },
    });
    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.axiosInstance.interceptors.request.use(
      (config: any) => {
        const state = authStore.getState();
        const token = state.token;
        if (!config.headers) config.headers = {} as any;
        if (token && config.withToken !== false) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        console.log(`[API REQUEST] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error(`[API REQUEST ERROR]`, error);
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse<any>>) => {
        const body = response.data as any;
        const data = (body && typeof body === 'object' && 'data' in body) ? body.data : body;
        console.log(`[API RESPONSE SUCCESS] ${response.config.method?.toUpperCase()} ${response.config.url}`, { status: response.status, dataSize: JSON.stringify(data)?.length });
        return data;
      },
      (error: AxiosError<ApiError>) => {
        console.error(`[API RESPONSE ERROR] ${error.config?.method?.toUpperCase()} ${error.config?.url}`, error.response?.data || error.message);
        
        if (error.response?.status === 401) {
          authStore.getState().logout();
          userStore.getState().reset();
          router.replace("/");
        }

        if (error.response) {
          const status = error.response.data?.statusCode || error.response.status;
          const errorData = error.response.data as any;
          const displayMessage = errorData?.message || error.message || "An error occurred";
          return Promise.reject({ message: displayMessage, statusCode: status, data: errorData?.data });
        }
        return Promise.reject({ message: error.message, statusCode: 0 });
      }
    );
  }

  private async request<T>(config: ApiConfig): Promise<T> {
    const response = await this.axiosInstance.request<ApiResponse<T>>(config);
    return response as any;
  }

  public async get<T>(url: string, config?: ApiConfig): Promise<T> {
    return this.request<T>({ method: "GET", url, ...config });
  }

  public async post<T>(url: string, data?: any, config?: ApiConfig): Promise<T> {
    return this.request<T>({ method: "POST", url, data, ...config });
  }

  public async put<T>(url: string, data?: any, config?: ApiConfig): Promise<T> {
    return this.request<T>({ method: "PUT", url, data, ...config });
  }

  public async patch<T>(url: string, data?: any, config?: ApiConfig): Promise<T> {
    return this.request<T>({ method: "PATCH", url, data, ...config });
  }

  public async delete<T>(url: string, config?: ApiConfig): Promise<T> {
    return this.request<T>({ method: "DELETE", url, ...config });
  }

  public invalidateQueries(queryKey: string | string[]) {
    queryClient.invalidateQueries({
      queryKey: Array.isArray(queryKey) ? queryKey : [queryKey],
    });
  }

  public getInstance(): AxiosInstance {
    return this.axiosInstance;
  }
}

export default new ApiService();
