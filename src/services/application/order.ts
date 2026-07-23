import {AxiosInstance} from 'axios';
import {
  OrderInitialize,
  PaystackOrder,
} from '../../interface/application/order';

class Home {
  async initialize(
    client: AxiosInstance,
    data: OrderInitialize,
    // pdata: PaystackOrder,
    // getter: (val: {orderId: string; reference: string}) => void,
  ) {
    try {
      const url = '/api/orders/initialize';
      const response = await client.post(url, data);
      console.log(response.data);
      if (response.status === 200) {
        return response.data.data.orderId;
        // return await this.initializePaystack(client, {
        //   ...pdata,
        //   orderId: response.data.data.orderId,
        // });
      }
    } catch (error: any) {
      console.log(error);
      return '';
    }
  }

  async initializePaystack(client: AxiosInstance, data: PaystackOrder) {
    try {
      const url = '/api/wallet/initialize';
      const response = await client.post(url, data);
      console.log(response.data);
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getOrders(client: AxiosInstance) {
    try {
      const url = '/api/orders';
      const response = await client.get(url);
      console.log('response of order ', {response: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getOffers(client: AxiosInstance) {
    try {
      const url = '/api/offers';
      const response = await client.get(url);
      console.log('response of offers ', {response: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async postToken(
    client: AxiosInstance,
    data: {token: string; userid: string; type: 'web' | 'mobile'},
  ) {
    try {
      const url = '/api/token';
      const response = await client.post(url, data);
      console.log(response.data);
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async checkToken(
    client: AxiosInstance,
    data: {userId: string; type: 'web' | 'mobile'},
  ) {
    try {
      const url = '/api/token/check';
      const response = await client.post(url, data);
      console.log({checks: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      // console.log(error);
      return false;
    }
  }
}

const orderService = new Home();

export default orderService;
