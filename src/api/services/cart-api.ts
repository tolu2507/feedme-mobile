import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiService from '../common/api-service';
import { AddCartItem, ItemToUpdate, CartItem } from '../../interface/application/cart';

export const useCartQuery = () => {
  return useQuery({
    queryKey: ['cart'],
    queryFn: () => apiService.get<CartItem[]>('/api/cart'),
  });
};

export const useUpdateCartMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (items: ItemToUpdate[]) => apiService.put('/api/cart', { items }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useAddToCartMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (item: AddCartItem) => apiService.post('/api/cart', item),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useClearCartMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiService.delete('/api/cart'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useRemoveCartItemMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (cartid: string) => apiService.delete(`/api/cart/${cartid}?cartid=${cartid}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

export const useUpdateCartQuantityMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ cartid, quantity }: { cartid: string; quantity: number }) => 
      apiService.patch(`/api/cart/${cartid}?cartid=${cartid}`, { cartid, quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};
