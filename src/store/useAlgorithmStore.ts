import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AlgorithmStoreState {
  favorites: string[];
  recentlyViewed: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  addRecentlyViewed: (id: string) => void;
  clearRecentlyViewed: () => void;
}

export const useAlgorithmStore = create<AlgorithmStoreState>()(
  persist(
    (set, get) => ({
      favorites: ['quick-sort', 'dijkstra', 'knapsack-01'], // sensible defaults
      recentlyViewed: ['quick-sort', 'dijkstra'],

      toggleFavorite: (id: string) => {
        const { favorites } = get();
        if (favorites.includes(id)) {
          set({ favorites: favorites.filter((favId) => favId !== id) });
        } else {
          set({ favorites: [...favorites, id] });
        }
      },

      isFavorite: (id: string) => {
        return get().favorites.includes(id);
      },

      addRecentlyViewed: (id: string) => {
        const { recentlyViewed } = get();
        const updated = [id, ...recentlyViewed.filter((item) => item !== id)].slice(0, 6);
        set({ recentlyViewed: updated });
      },

      clearRecentlyViewed: () => {
        set({ recentlyViewed: [] });
      },
    }),
    {
      name: 'algoverse-user-algorithms',
    }
  )
);
