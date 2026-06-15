import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Promotion } from '@/types';
import { getDefaultStore, getStoreById, stores } from '@/data/stores';
import { getActivePromotions } from '@/utils/dateFilter';
import { getPromotionsByStoreId } from '@/data/promotions';

interface AppState {
  currentStoreId: string;
  isPreviewMode: boolean;
  previewStoreId: string | null;
  setCurrentStore: (id: string) => void;
  enterPreviewMode: () => void;
  exitPreviewMode: () => void;
  setPreviewStore: (id: string) => void;
  getActiveStorePromotions: (storeId: string) => Promotion[];
  getEffectiveStoreId: () => string;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentStoreId: getDefaultStore().id,
      isPreviewMode: false,
      previewStoreId: null,

      setCurrentStore: (id: string) => {
        const store = getStoreById(id);
        if (store) {
          set({ currentStoreId: id });
        }
      },

      enterPreviewMode: () => set({ isPreviewMode: true, previewStoreId: get().currentStoreId }),

      exitPreviewMode: () => set({ isPreviewMode: false, previewStoreId: null }),

      setPreviewStore: (id: string) => {
        const store = getStoreById(id);
        if (store) {
          set({ previewStoreId: id });
        }
      },

      getActiveStorePromotions: (storeId: string) => {
        const allPromotions = getPromotionsByStoreId(storeId);
        return getActivePromotions(allPromotions);
      },

      getEffectiveStoreId: () => {
        const state = get();
        if (state.isPreviewMode && state.previewStoreId) {
          return state.previewStoreId;
        }
        return state.currentStoreId;
      },
    }),
    {
      name: 'auto-dealer-store',
      partialize: (state) => ({ currentStoreId: state.currentStoreId }),
    }
  )
);

export function useCurrentStore() {
  const effectiveStoreId = useAppStore((s) => s.getEffectiveStoreId());
  return getStoreById(effectiveStoreId) || getDefaultStore();
}

export function useAllStores() {
  return stores;
}
