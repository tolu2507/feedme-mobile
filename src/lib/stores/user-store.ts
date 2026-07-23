import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import * as storage from "@/lib/storage";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

interface UserState {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set) => ({
        profile: null,
        setProfile: (profile: UserProfile) => set({ profile }),
        reset: () => set({ profile: null }),
      }),
      {
        name: "feedme-user-storage",
        storage: createJSONStorage(() => storage),
      }
    ),
    { name: "user-store", enabled: __DEV__ }
  )
);

export const userStore = useUserStore;
