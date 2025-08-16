import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { initDatabase } from "@/services/database";
import { ErrorBoundary } from "@/components";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    Baloo2_400Regular: require("@/assets/fonts/Baloo2-Regular.ttf"),
    Nunito_400Regular: require("@/assets/fonts/Nunito-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    const initDB = async () => {
      try {
        await initDatabase();
        console.log("Database initialized.");
      } catch (err) {
        console.error("Database initialization failed:", err);
      }
    };
    initDB();
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <ErrorBoundary>
      <Stack />
    </ErrorBoundary>
  );
}
