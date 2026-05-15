import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavorites = create(
  persist(
    (set, get) => ({
      favorites: [],

      isFavorite: (productId) => get().favorites.some(p => p.id === productId),

      toggleFavorite: (product) => {
        const existing = get().favorites.find(p => p.id === product.id);
        if (existing) {
          set({ favorites: get().favorites.filter(p => p.id !== product.id) });
        } else {
          set({ favorites: [...get().favorites, product] });
        }
      },

      clearFavorites: () => set({ favorites: [] }),
    }),
    { name: 'shoppingspree-favorites' }
  )
);
