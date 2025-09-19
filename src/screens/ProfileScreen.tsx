import React, { useContext } from "react";
import { View, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { Button, Text, Card, useTheme } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);
  const navigation = useNavigation<any>();
  const theme = useTheme();
  const colors = theme.colors;

  const handleLogout = async () => {
    await logout();
    navigation.replace("Login");
  };

  return (
   <ScreenWrapper>
      <Card style={{ padding: 15, marginBottom: 20 }}>
        <Text style={{ fontWeight: "bold", marginBottom: 5, color: colors.onSurface }}>
          Email:
        </Text>
        <Text style={{ color: colors.onSurface }}>{user?.email}</Text>
      </Card>

      <Button mode="contained" buttonColor={colors.error} onPress={handleLogout}>
        Logout
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
});
