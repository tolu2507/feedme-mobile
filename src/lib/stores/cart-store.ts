import { create } from 'zustand';
import { ProductItem } from '../../components/renders';

interface CartItem extends ProductItem {
  cartQuantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: ProductItem, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  
  addToCart: (product, quantity) => set((state) => {
    const existingItem = state.items.find(item => item.id === product.id);
    if (existingItem) {
      return {
        items: state.items.map(item =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + quantity }
            : item
        ),
      };
    }
    return { items: [...state.items, { ...product, cartQuantity: quantity }] };
  }),

  removeFromCart: (productId) => set((state) => ({
    items: state.items.filter(item => item.id !== productId),
  })),

  clearCart: () => set({ items: [] }),
}));
