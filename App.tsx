import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import {
  AppProvider,
  useApp
} from "./src/context/AppContext";

import AppNavigator from "./src/navigation/AppNavigator";

function Root() {
  const { dark } = useApp();

  return (
    <>
      <StatusBar style={dark ? "light" : "dark"} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Root />
      </AppProvider>
    </SafeAreaProvider>
  );
}
