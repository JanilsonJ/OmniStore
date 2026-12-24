import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from '../../../shared/utils/storage';
import { CartItem, Product } from '../types/product';

/** O que "Desfazer" precisa para pôr o item de volta onde estava. */
export type RemovedItem = { item: CartItem; index: number };

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => RemovedItem | undefined;
  restoreItem: (removed: RemovedItem) => void;
  updateQuantity: (productId: number, delta: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const currentItems = get().items;
        const existingIndex = currentItems.findIndex(
          (item) => item.product.id === product.id,
        );

        if (existingIndex > -1) {
          const updated = currentItems.map((item, index) =>
            index === existingIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
          set({ items: updated });
        } else {
          set({ items: [...currentItems, { product, quantity: 1 }] });
        }
      },

      removeItem: (productId) => {
        const { items } = get();
        const index = items.findIndex((item) => item.product.id === productId);
        if (index < 0) return undefined;

        set({ items: items.filter((_, position) => position !== index) });
        return { item: items[index], index };
      },

      restoreItem: ({ item, index }) => {
        const { items } = get();
        const added = items.find(
          (other) => other.product.id === item.product.id,
        );

        // Adicionado de novo antes do "Desfazer": soma em vez de duplicar.
        set({
          items: added
            ? items.map((other) =>
                other === added
                  ? { ...other, quantity: other.quantity + item.quantity }
                  : other,
              )
            : [...items.slice(0, index), item, ...items.slice(index)],
        });
      },

      updateQuantity: (productId, delta) => {
        const updated = get()
          .items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0);

        set({ items: updated });
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'loja-cart-storage',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

/** Unidades no carrinho, o número do contador. */
export const selectCartCount = ({ items }: CartState) =>
  items.reduce((count, item) => count + item.quantity, 0);
