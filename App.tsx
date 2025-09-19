import React, { useContext } from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider, AuthContext } from "./src/context/AuthContext";
import { View, ActivityIndicator } from "react-native";
import { Provider as PaperProvider, DefaultTheme } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#6200ee",
  secondary: "#03dac6",
  background: "#f6f6f6",
  surface: "#ffffff",
  text: "#000000",
  error: "#b00020",
  success: "#4caf50",
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <AppNavigatorWithLoader />
      </AuthProvider>
    </PaperProvider>
  );
}

function AppNavigatorWithLoader() {
  const { initializing } = useContext(AuthContext);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
