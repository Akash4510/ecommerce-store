import { create } from 'zustand';

import { Product } from '@/types';

interface PreviewModalState {
  isOpen: boolean;
  data?: Product;
  open: (data: Product) => void;
  close: () => void;
}

export const usePreviewModal = create<PreviewModalState>((set) => ({
  isOpen: false,
  data: undefined,
  open: (data) => set({ isOpen: true, data }),
  close: () => set({ isOpen: false, data: undefined }),
}));
