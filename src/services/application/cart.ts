import {AxiosInstance} from 'axios';
import {AddCartItem, ItemToUpdate} from '../../interface/application/cart';

class Home {
  async getCart(client: AxiosInstance) {
    try {
      const url = '/api/cart';
      const response = await client.get(url);
      console.log(response);
      if (response.status === 200) {
        return response.data.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async updateCart(client: AxiosInstance, items: ItemToUpdate[]) {
    try {
      const url = '/api/cart';
      const response = await client.put(url, {items});
      console.log(response);
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async addToCart(client: AxiosInstance, items: AddCartItem) {
    try {
      const url = '/api/cart';
      const response = await client.post(url, items);
      console.log(response);
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async clearCart(client: AxiosInstance) {
    try {
      const url = '/api/cart';
      const response = await client.delete(url);
      console.log(response);
      if (response.status === 200) {
        return this.getCart(client);
      }
    } catch (error: any) {
      console.log(error);
      return {};
    }
  }

  async removeCartItem(client: AxiosInstance, cartid: string) {
    try {
      const url = `/api/cart/${cartid}?cartid=${cartid}`;
      const response = await client.delete(url);
      console.log(response);
      if (response.status === 200) {
        return this.getCart(client);
      }
    } catch (error: any) {
      console.log(error);
      return {};
    }
  }

  async updateCartQuantity(
    client: AxiosInstance,
    cartid: string,
    quantity: number,
  ) {
    console.log(quantity);
    try {
      const url = `/api/cart/${cartid}?cartid=${cartid}`;
      const response = await client.patch(url, {cartid, quantity});
      console.log(response);
      if (response.status === 200) {
        return response.data.success;
      }
    } catch (error: any) {
      console.log(error);
      return false;
    }
  }
}

const cartService = new Home();

export default cartService;
