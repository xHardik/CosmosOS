import { create } from 'zustand';

interface ShellStore {
  isStartMenuOpen: boolean;
  isHelpOpen: boolean;
  isNotifOpen: boolean;
  toggleStartMenu: () => void;
  closeStartMenu: () => void;
  toggleHelp: () => void;
  closeHelp: () => void;
  toggleNotif: () => void;
  closeNotif: () => void;
}

export const useShellStore = create<ShellStore>((set) => ({
  isStartMenuOpen: false,
  isHelpOpen: false,
  isNotifOpen: false,
  toggleStartMenu: () => set((state) => ({ isStartMenuOpen: !state.isStartMenuOpen, isNotifOpen: false, isHelpOpen: false })),
  closeStartMenu: () => set({ isStartMenuOpen: false }),
  toggleHelp: () => set((state) => ({ isHelpOpen: !state.isHelpOpen, isNotifOpen: false, isStartMenuOpen: false })),
  closeHelp: () => set({ isHelpOpen: false }),
  toggleNotif: () => set((state) => ({ isNotifOpen: !state.isNotifOpen, isHelpOpen: false, isStartMenuOpen: false })),
  closeNotif: () => set({ isNotifOpen: false }),
}));
