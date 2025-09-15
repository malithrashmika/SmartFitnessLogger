import React, { useContext } from "react";
import { View, ActivityIndicator } from "react-native";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider, AuthContext } from "./src/context/AuthContext";
import { NavigationContainer } from "@react-navigation/native";

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppNavigatorWithLoader />
      </NavigationContainer>
    </AuthProvider>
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
  return <AppNavigator />;
}
