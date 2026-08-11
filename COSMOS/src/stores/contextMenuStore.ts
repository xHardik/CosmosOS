import { create } from 'zustand';

export interface MenuItem {
  id: string;
  label: string;
  icon?: string; // string identifier for lucide icons if we want, or we just map it in the component
  action?: () => void;
  divider?: boolean;
}

interface ContextMenuStore {
  isOpen: boolean;
  x: number;
  y: number;
  items: MenuItem[];
  openMenu: (x: number, y: number, items: MenuItem[]) => void;
  closeMenu: () => void;
}

export const useContextMenuStore = create<ContextMenuStore>((set) => ({
  isOpen: false,
  x: 0,
  y: 0,
  items: [],
  openMenu: (x, y, items) => set({ isOpen: true, x, y, items }),
  closeMenu: () => set({ isOpen: false }),
}));
