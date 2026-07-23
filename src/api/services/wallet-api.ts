import { useMutation, useQuery } from '@tanstack/react-query';
import apiService from '../common/api-service';
import { EmailOrders, OrderData } from '../../interface/application/order';

export const useSendEmailMutation = () => {
  return useMutation({
    mutationFn: (data: EmailOrders) => apiService.post<any>('/api/email/send-order-confirmation', data),
  });
};

export const usePayWithWalletMutation = () => {
  const sendEmailMutation = useSendEmailMutation();
  
  return useMutation({
    mutationFn: async ({ orderData, emailData }: { orderData: OrderData; emailData: EmailOrders }) => {
      const res = await apiService.post<any>('/api/wallet', { orderData });
      // In the new API structure, res contains the unwrapped data, e.g. { orderId: '...' }
      if (res && res.orderId) {
        let newData = {
          ...emailData,
          userOrderProps: {
            ...emailData.userOrderProps,
            orderNumber: res.orderId,
          },
          adminOrderProps: {
            ...emailData.adminOrderProps,
            orderNumber: res.orderId,
          },
        };
        // call the email endpoint directly using apiService
        return apiService.post<any>('/api/email/send-order-confirmation', newData);
      }
      return res;
    },
  });
};

export const useTransactionsQuery = () => {
  return useQuery({
    queryKey: ['transactions'],
    queryFn: () => apiService.get<any[]>('/api/wallet/transaction'),
  });
};

export const useWalletQuery = () => {
  return useQuery({
    queryKey: ['wallet'],
    queryFn: () => apiService.get<any>('/api/wallet/balance'),
  });
};
