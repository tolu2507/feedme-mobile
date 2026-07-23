import * as storage from "@/lib/storage";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

interface AuthState {
  token: string | null;
  isHydrated: boolean;
  userEmail: string | null;
  login: (token: string, email: string) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        token: null,
        isHydrated: false,
        userEmail: null,
        login: (token: string, email: string) => set({ token, userEmail: email }),
        logout: () => set({ token: null }),
        hydrate: () => set({ isHydrated: true }),
      }),
      {
        name: "feedme-auth-storage",
        storage: createJSONStorage(() => storage),
        onRehydrateStorage: () => (state, error) => {
          if (error) console.error("Failed to rehydrate auth store:", error);
          if (state) state.hydrate();
        },
      }
    ),
    { name: "auth-store", enabled: __DEV__ }
  )
);

export const useAuthToken = () => useAuthStore((state) => state.token);
export const useIsAuthenticated = () => useAuthStore((state) => !!state.token);
export const authStore = useAuthStore;
