import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { updateWorkout, Workout } from "../services/workoutService";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function EditWorkoutScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { workout } = route.params as { workout: Workout };

  const [title, setTitle] = useState(workout.title);
  const [duration, setDuration] = useState(workout.duration.toString());

  const handleUpdate = async () => {
    if (!title || !duration) {
      Alert.alert("Error", "Please enter all fields");
      return;
    }
    try {
      await updateWorkout(workout.id!, { title, duration: parseInt(duration) });
      Alert.alert("Success", "Workout updated!");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Workout Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      <Text style={styles.label}>Duration (minutes)</Text>
      <TextInput style={styles.input} value={duration} onChangeText={setDuration} keyboardType="numeric" />
      <Button title="Update Workout" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { marginBottom: 5, fontWeight: "bold" },
  input: { borderWidth: 1, borderColor: "#ccc", marginBottom: 15, padding: 8, borderRadius: 5 },
});
