import React, { useState, useContext } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { TextInput, Button, useTheme } from "react-native-paper";
import { Workout, updateWorkout } from "../services/workoutService";
import { AuthContext } from "../context/AuthContext";
import ScreenWrapper from "../components/ScreenWrapper";

type RouteParams = {
  workout: Workout;
};

export default function EditWorkoutScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { workout } = route.params as RouteParams;
  const { user } = useContext(AuthContext);

  const theme = useTheme();
  const colors = theme.colors;

  const [title, setTitle] = useState(workout.title);
  const [duration, setDuration] = useState(workout.duration.toString());

  const handleUpdate = async () => {
    if (!title || !duration) {
      Alert.alert("Error", "Please enter all fields");
      return;
    }
    try {
      await updateWorkout(workout.id!, {
        userId: user!.uid,
        title,
        duration: parseInt(duration),
        date: workout.date, // keep original date
      });
      Alert.alert("Success", "Workout updated!");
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
      <Button mode="contained" buttonColor={colors.primary} onPress={handleUpdate}>
        Update Workout
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { marginBottom: 15 },
});
