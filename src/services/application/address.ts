import {AxiosInstance} from 'axios';
import {Address} from '../../interface/application/address';

class Home {
  async getDeliverLocations(client: AxiosInstance) {
    try {
      const url = '/api/delivery-locations';
      const response = await client.get(url);
      console.log('addres locators => ', {response: response.data.location});
      if (response.status === 200) {
        return response.data.location;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async getAddresses(client: AxiosInstance) {
    try {
      const url = '/api/addresses';
      const response = await client.get(url);
      console.log('response of addresses ', {response});
      if (response.status === 200) {
        return response.data.address;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async createAddress(client: AxiosInstance, address: Address) {
    try {
      const url = '/api/addresses';
      const it: Omit<Address, 'id'> = {
        label: address.label,
        street: address.street,
        city: address.city,
        state: address.state,
        zip: address.state,
        country: address.country,
        phone: '08094787819',
      };
      console.log(it);
      const response = await client.post(url, it);
      console.log(response);
      if (response.status === 200) {
        return response.data;
      }
    } catch (error: any) {
      console.log(error);
      return [];
    }
  }

  async updateAddress(
    client: AxiosInstance,
    id: string,
    address: Partial<Address>,
  ) {
    try {
      const url = '/api/addresses';
      const response = await client.patch(url, {id, address});
      console.log(response);
      if (response.status === 200) {
        return response.data.success;
      }
    } catch (error: any) {
      console.log(error);
      return false;
    }
  }

  async removeAddress(client: AxiosInstance, cartid: string) {
    try {
      const url = `/api/cart/id?id=${cartid}`;
      const response = await client.delete(url);
      console.log(response);
      if (response.status === 200) {
        return true;
      }
    } catch (error: any) {
      console.log(error);
      return false;
    }
  }
}

const addressService = new Home();

export default addressService;
