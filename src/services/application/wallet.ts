import {AxiosInstance} from 'axios';
import {EmailOrders, OrderData} from '../../interface/application/order';

class Home {
  async payWithWallet(
    client: AxiosInstance,
    orderData: OrderData,
    data: EmailOrders,
  ) {
    try {
      const url = '/api/wallet';
      const response = await client.post(url, {orderData});
      console.log(response.data);
      if (response.data.success) {
        let newData = {
          ...data,
          userOrderProps: {
            ...data.userOrderProps,
            orderNumber: response.data.data.orderId,
          },
          adminOrderProps: {
            ...data.adminOrderProps,
            orderNumber: response.data.data.orderId,
          },
        };
        return await this.sendEmail(client, newData);
      } else {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async sendEmail(client: AxiosInstance, data: EmailOrders) {
    console.log('started email sending');
    try {
      const url = '/api/email/send-order-confirmation';
      const response = await client.post(url, data);
      console.log(response);
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return {};
    }
  }

  async getTransactions(client: AxiosInstance) {
    try {
      const url = '/api/wallet/transaction';
      const response = await client.get(url);
      console.log({transaction: response.data});
      if (response.status === 200) {
        return response.data.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getWallet(client: AxiosInstance) {
    try {
      const url = '/api/wallet/balance';
      const response = await client.get(url);
      console.log({wallet: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }
}

const walletService = new Home();

export default walletService;
