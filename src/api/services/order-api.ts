import { useMutation, useQuery } from '@tanstack/react-query';
import apiService from '../common/api-service';
import { OrderInitialize, PaystackOrder } from '../../interface/application/order';

export const useInitializeOrderMutation = () => {
  return useMutation({
    mutationFn: async (data: OrderInitialize) => {
      const res = await apiService.post<any>('/api/orders/initialize', data);
      return res?.orderId || res;
    },
  });
};

export const useInitializePaystackMutation = () => {
  return useMutation({
    mutationFn: (data: PaystackOrder) => apiService.post<any>('/api/wallet/initialize', data),
  });
};

export const useOrdersQuery = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => apiService.get<any[]>('/api/orders'),
  });
};

export const useOffersQuery = () => {
  return useQuery({
    queryKey: ['offers'],
    queryFn: () => apiService.get<any[]>('/api/offers'),
  });
};

export const usePostTokenMutation = () => {
  return useMutation({
    mutationFn: (data: { token: string; userid: string; type: 'web' | 'mobile' }) => 
      apiService.post<any>('/api/token', data),
  });
};

export const useCheckTokenMutation = () => {
  return useMutation({
    mutationFn: (data: { userId: string; type: 'web' | 'mobile' }) => 
      apiService.post<any>('/api/token/check', data),
  });
};
