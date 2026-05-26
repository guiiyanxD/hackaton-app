import { create } from 'zustand';

export interface User { id: string; nombre: string; email: string; }
export interface Toast { id: string; message: string; tone: 'success' | 'error' | 'info'; }

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
  toasts: Toast[];
  addToast: (message: string, tone?: Toast['tone']) => void;
  removeToast: (id: string) => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
  toasts: [],
  addToast: (message, tone = 'info') =>
    set((s) => ({ toasts: [...s.toasts, { id: crypto.randomUUID(), message, tone }] })),
  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
