import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SQLiteProvider } from "expo-sqlite";
import { useFonts } from "expo-font";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";
import { JetBrainsMono_500Medium } from "@expo-google-fonts/jetbrains-mono/500Medium";
import { migrate } from "../src/database";
import { StatusBar, Text, View } from "react-native";
import type { ErrorBoundaryProps } from "expo-router";

const client = new QueryClient({
  defaultOptions: {
    queries: { networkMode: "always", retry: false },
    mutations: { networkMode: "always", retry: false },
  },
});
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#111514",
      }}
    >
      <Text style={{ color: "#D6B779" }}>{error.message}</Text>
      <Text
        accessibilityRole="button"
        style={{ color: "#C6CBC4", paddingVertical: 16 }}
        onPress={retry}
      >
        Reintentar / Retry
      </Text>
    </View>
  );
}
export default function Layout() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    JetBrainsMono_500Medium,
  });
  if (error) throw error;
  if (!loaded) return null;
  return (
    <QueryClientProvider client={client}>
      <SQLiteProvider databaseName="atlas.db" onInit={migrate}>
        <StatusBar barStyle="light-content" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#111514" },
          }}
        />
      </SQLiteProvider>
    </QueryClientProvider>
  );
}
