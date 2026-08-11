import { create } from 'zustand';

interface WidgetState {
  id: string;
  type: string;
  position: { x: number, y: number };
}

interface WidgetStore {
  widgets: WidgetState[];
  updatePosition: (id: string, pos: { x: number, y: number }) => void;
}

export const useWidgetStore = create<WidgetStore>((set) => ({
  widgets: [],
  updatePosition: (id, pos) => set((state) => ({
    widgets: state.widgets.map(w => w.id === id ? { ...w, position: pos } : w)
  })),
}));
