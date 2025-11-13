import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// Types
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // UI state
  theme: 'light' | 'dark' | 'system';
  sidebarOpen: boolean;
  loading: boolean;
  
  // Navigation state
  currentPage: string;
  
  // Actions
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
  setCurrentPage: (page: string) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        theme: 'system',
        sidebarOpen: false,
        loading: false,
        currentPage: '/',

        // Actions
        setUser: (user) =>
          set(
            { 
              user, 
              isAuthenticated: !!user 
            },
            false,
            'setUser'
          ),

        setTheme: (theme) =>
          set({ theme }, false, 'setTheme'),

        toggleSidebar: () =>
          set(
            (state) => ({ sidebarOpen: !state.sidebarOpen }),
            false,
            'toggleSidebar'
          ),

        setSidebarOpen: (sidebarOpen) =>
          set({ sidebarOpen }, false, 'setSidebarOpen'),

        setLoading: (loading) =>
          set({ loading }, false, 'setLoading'),

        setCurrentPage: (currentPage) =>
          set({ currentPage }, false, 'setCurrentPage'),

        logout: () =>
          set(
            {
              user: null,
              isAuthenticated: false,
              sidebarOpen: false,
            },
            false,
            'logout'
          ),
      }),
      {
        name: 'app-storage',
        partialize: (state) => ({
          theme: state.theme,
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: 'app-store',
    }
  )
);
