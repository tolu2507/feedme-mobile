import {Product, ProductOption} from './home';
import {Offers} from './order';

export interface ItemToUpdate {
  product_id?: string | null;
  bundle_id?: string | null;
  option?: any;
  quantity: number;
  price?: number | null;
}

export interface AddCartItem {
  productId: string | null;
  quantity: number;
  selectedOption?: ProductOption | null;
  bundleId?: string | null;
  offerId?: string | null;
}

export interface Bundle {
  created_at: string;
  description: string;
  id: string;
  name: string;
  price: number;
  published_status: string;
  stock_status: string;
  thumbnail_url: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  cart_id: string;
  product_id: string | null;
  option: ProductOption | null;
  quantity: number;
  price: number;
  created_at: string; // ISO date string
  bundle_id: string | null;
  products: Product | null;
  bundles: Bundle | null; // Can define later if bundles has a structure
  offer_id: string | null;
  offers: Offers | null;
}
