import { useMutation, useQuery } from '@tanstack/react-query';
import apiService from '../common/api-service';

export const useProductsByTag = (tag: string) => {
  return useQuery({
    queryKey: ['products', tag],
    queryFn: async () => {
      const res = await apiService.get<any>(`/api/products?tag=${tag}`);
      return res?.products || [];
    },
  });
};

export const useBundlesQuery = () => {
  return useQuery({
    queryKey: ['bundles'],
    queryFn: async () => {
      const res = await apiService.get<any>('/api/bundles');
      return res?.products || [];
    },
  });
};

export const useCategoryProductsQuery = (catid: string) => {
  return useQuery({
    queryKey: ['categoryProductsOnly', catid],
    queryFn: async () => {
      const res = await apiService.get<any>(`/api/category/get-products?catid=${catid}`);
      return res?.products || [];
    },
    enabled: !!catid,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await apiService.get<any>('/api/category/get-categories');
      console.log({resat:res.categories})
      return res?.categories || [];
    },
  });
};

export const useBanners = () => {
  return useQuery({
    queryKey: ['banners'],
    queryFn: async () => {
      const res = await apiService.get<any>('/api/banners');
      return res?.banners || [];
    },
  });
};

export const useHomeOrdersQuery = () => {
  return useQuery({
    queryKey: ['homeOrders'],
    queryFn: () => apiService.get<any>('/api/orders'),
  });
};

export const useChatAIMutation = () => {
  return useMutation({
    mutationFn: async (data: any[]) => {
      const res = await apiService.post<any>('/api/ai', { history: data });
      return res?.response || '';
    },
  });
};
