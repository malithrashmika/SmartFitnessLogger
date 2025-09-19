import React, { useState, useContext } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { addWorkout } from "../services/workoutService";
import { useNavigation } from "@react-navigation/native";
import { TextInput, Button, useTheme } from "react-native-paper";
import { Timestamp } from "firebase/firestore";
import ScreenWrapper from "../components/ScreenWrapper";

export default function AddWorkoutScreen() {
  const { user } = useContext(AuthContext);
  const navigation = useNavigation<any>();
  const theme = useTheme();
  const colors = theme.colors;

  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");

  const handleAdd = async () => {
    if (!title || !duration) {
      Alert.alert("Error", "Please enter all fields");
      return;
    }
    try {
      await addWorkout({
        userId: user!.uid,
        title,
        duration: parseInt(duration),
        date: Timestamp.now(),
      });
      Alert.alert("Success", "Workout added!");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
     <ScreenWrapper>
      <TextInput label="Workout Title" value={title} onChangeText={setTitle} mode="outlined" />
      <TextInput
        label="Workout Title"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Duration (minutes)"
        value={duration}
        onChangeText={setDuration}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
      />

      <Button mode="contained" buttonColor={colors.primary} onPress={handleAdd}>
        Add Workout
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { marginBottom: 15 },
});
