import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/api/client/queryClient";
import { PaystackProvider } from "react-native-paystack-webview";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <PaystackProvider publicKey={'pk_live_1cd0553f04a4b18621e064be5b0d3f67d51dfca6'}>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </PaystackProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
