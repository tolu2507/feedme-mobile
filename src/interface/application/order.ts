import {ProductOption} from './home';

export interface OrderInitialize {
  email: string;
  amount: number;
  orderDetails: OrderData;
}

export interface OrderData {
  userId: string;
  cartItems: {
    productId: string | null;
    bundleId: string | null;
    quantity: number;
    price: number;
    option: ProductOption;
    offerId: string | null;
  }[];
  shippingAddress: {
    fullName: string;
    street: string;
    location: string;
    phone: string;
  };
  totalAmount: number;
  totalAmountPaid: number;
  deliveryFee: number;
  local_government: string;
  voucherId: string | null;
  paymentMethod: string;
}

export interface EmailOrders {
  adminEmail: 'orders.feedmeafrica@gmail.com';
  userEmail: string;
  adminOrderProps: {
    orderNumber: string;
    customerName: string;
    customerPhone: string;
    itemsOrdered: {
      title: string;
      price: number;
      quantity: number;
    }[];
    deliveryAddress: string;
    localGovernment: string;
  };
  userOrderProps: {
    orderNumber: string;
    customerName: string;
    customerPhone: string;
    itemsOrdered: {
      title: string;
      price: number;
      quantity: number;
    }[];
    deliveryAddress: string;
    deliveryFee: number;
    serviceCharge: number;
    totalAmount: number;
    totalAmountPaid: number;
    userid: string;
  };
}

export interface PaystackOrder {
  email: string;
  amount: number;
  type: 'direct_payment';
  orderId: string;
  autoAppliedReferralVoucher: boolean;
  customerName: string;
  customerPhone: string;
  itemsOrdered: {
    title: string;
    price: number;
    quantity: number;
  }[];
  deliveryAddress: string;
  localGovernment: string;
  deliveryFee: number;
  serviceCharge: number;
  subtotal: number;
  user_id: string;
}

interface ShippingAddress {
  phone: string;
  street: string;
  fullName: string;
  location: string;
}

interface Product {
  name: string;
  images: string[];
}

export interface OrderItem {
  id: string;
  price: number;
  option: string | null;
  order_id: string;
  products: Product;
  quantity: number;
  bundle_id: string | null;
  vendor_id: string | null;
  product_id: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: string;
  total_amount: number;
  voucher_id: string | null;
  shipping_address: ShippingAddress;
  payment_method: string;
  created_at: string;
  updated_at: string;
  payment_status: string;
  delivery_fee: number;
  local_government: string;
  total_amount_paid: number;
  admin_viewed: boolean;
  reference: string;
  order_items: OrderItem[];
  order_id: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  wallet_id: string | null;
  transaction_id: string;
  amount: number;
  currency: string;
  payment_status: any;
  payment_gateway: any;
  reference: string | null;
  created_at: string;
  updated_at: string;
  description: string | null;
  order_id: string | null;
}

export interface Offers {
  available_slots: number;
  categories: {
    id: string;
    title: string;
  };
  category_id: string;
  created_at: string;
  description: string;
  end_date: string;
  id: string;
  image_url: string;
  price_per_slot: number;
  start_date: string;
  status: string;
  title: string;
  total_slots: number;
  updated_at: string;
  weight_per_slot: string;
}
