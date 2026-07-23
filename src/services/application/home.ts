import {AxiosInstance} from 'axios';
import {Message} from '../../hooks/useAihook';

class Home {
  async getProductByTag(client: AxiosInstance, tag: string) {
    try {
      const url = `/api/products?tag=${tag}`;
      const response = await client.get(url);
      console.log({[tag]: response.data});
      if (response.status === 200) {
        return response.data.products;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getBundle(client: AxiosInstance) {
    try {
      const url = '/api/bundles';
      const response = await client.get(url);
      // console.log({[tag]: response.data});
      if (response.status === 200) {
        return response.data.products;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getCategoryByProduct(
    client: AxiosInstance,
    catid: string,
    productid: string,
  ) {
    try {
      const url = `/api/category/get-products?catid=${catid}&productid=${productid}`;
      const response = await client.get(url);
      console.log(response);
      if (response.status === 200) {
        return response.data.products;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getCategory(client: AxiosInstance) {
    try {
      const url = '/api/category/get-categories';
      const response = await client.get(url);
      console.log(response);
      if (response.status === 200) {
        return response.data.categories;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getBanner(client: AxiosInstance) {
    try {
      const url = '/api/banners';
      const response = await client.get(url);
      console.log({response});
      if (response.status === 200) {
        return response.data.banners;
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
      console.log({response: response.data});
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return {};
    }
  }

  async chatAI(client: AxiosInstance, data: Message[]): Promise<string> {
    try {
      const url = '/api/ai';
      const response = await client.post(url, {history: data});
      console.log(response.data);
      return response.data.response as string;
    } catch (error: any) {
      console.log(error);
      return '';
    }
  }
}

const homeService = new Home();

export default homeService;
