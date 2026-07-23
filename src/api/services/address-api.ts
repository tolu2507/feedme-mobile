import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiService from '../common/api-service';
import { Address } from '../../interface/application/address';

export const useDeliveryLocationsQuery = () => {
  return useQuery({
    queryKey: ['deliveryLocations'],
    queryFn: async () => {
      const res = await apiService.get<any>('/api/delivery-locations');
      return res?.location || [];
    },
  });
};

export const useAddressesQuery = () => {
  return useQuery({
    queryKey: ['addresses'],
    queryFn: async () => {
      const res = await apiService.get<any>('/api/addresses');
      return res?.address || [];
    },
  });
};

export const useCreateAddressMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (address: Address) => {
      const it: Omit<Address, 'id'> = {
        label: address.label,
        street: address.street,
        city: address.city,
        state: address.state,
        zip: address.state,
        country: address.country,
        phone: '08094787819', // preserving from original service
      };
      return apiService.post<any>('/api/addresses', it);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
  });
};

export const useUpdateAddressMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, address }: { id: string; address: Partial<Address> }) => 
      apiService.patch<any>('/api/addresses', { id, address }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
  });
};

export const useRemoveAddressMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiService.delete<any>(`/api/cart/id?id=${id}`), // preserving original strange url
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] });
    },
  });
};
