import React, { useState, useContext } from "react";
import { View, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { TextInput, Button, Text, useTheme } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";

export default function RegisterScreen() {
  const { register } = useContext(AuthContext);
  const navigation = useNavigation<any>();
  const theme = useTheme();
  const colors = theme.colors;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      await register(email, password);
      navigation.replace("MainTabs");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
   <ScreenWrapper>
      <Text style={[styles.title, { color: colors.onSurface }]}>Register</Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        style={styles.input}
        keyboardType="email-address"
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        mode="outlined"
        style={styles.input}
      />

      <Button
        mode="contained"
        buttonColor={colors.primary}
        onPress={handleRegister}
        style={{ marginTop: 10 }}
      >
        Register
      </Button>

      <Button
        mode="text"
        onPress={() => navigation.navigate("Login")}
        style={{ marginTop: 10 }}
      >
        Go to Login
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { marginBottom: 12 },
});
