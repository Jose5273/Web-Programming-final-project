import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UIState {
  isDarkMode: boolean;
  sidebarOpen: boolean;
  toggleDarkMode: () => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isDarkMode: false,
      sidebarOpen: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: "ui-store",
      storage: createJSONStorage(() => localStorage),
      // Only the theme preference is persisted; sidebar state resets per visit.
      partialize: (state) => ({ isDarkMode: state.isDarkMode }),
      // Rehydrate manually on the client to avoid server/client markup mismatches.
      skipHydration: true,
    },
  ),
);
