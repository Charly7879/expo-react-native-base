import "@/global.css";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/presentation/theme/components/animated-icon";
import { ThemedText } from "@/presentation/theme/components/themed-text";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <ThemedText>Hola mundo</ThemedText>
    </ThemeProvider>
  );
}
