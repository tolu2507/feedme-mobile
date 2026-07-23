import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '@/lib/stores/auth-store';

export function useProtectedRoute() {
  const segments = useSegments();
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const isHydrated = useAuthStore((state) => state.isHydrated);

  useEffect(() => {
    if (!isHydrated) return;
    console.log("hello",token,isHydrated,segments)

    const inAuthGroup = segments[0] === '(auth)';
    const isRoot = (segments as string[]).length === 0;
    
    console.log("inAuthGroup",inAuthGroup, "isRoot", isRoot)

    if (!token && !inAuthGroup) {
      console.log("signin")
      router.replace('/(auth)/signin');
    } else if (token && (inAuthGroup || isRoot)) {
      console.log("tab")
      if (isRoot) {
        // Give splash animation time to play
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 1500);
      } else {
        router.replace('/(tabs)');
      }
    }
  }, [token, segments, isHydrated]);
}
