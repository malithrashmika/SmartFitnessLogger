import React, { useState, useContext } from "react";
import { View, StyleSheet } from "react-native";
import { Text, TextInput, Button, Card } from "react-native-paper";
import { AuthContext } from "../context/AuthContext";
import { addWorkout } from "../services/workoutService";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useNavigation } from "@react-navigation/native";
import { Timestamp } from "firebase/firestore";
import { colors } from "./theme";

type AddWorkoutScreenProp = NativeStackNavigationProp<RootStackParamList, "MainTabs">;

export default function AddWorkoutScreen() {
  const { user } = useContext(AuthContext);
  const navigation = useNavigation<AddWorkoutScreenProp>();

  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");

  const handleAdd = async () => {
    if (!title || !duration) {
      alert("Please enter all fields");
      return;
    }
    try {
      await addWorkout({
        userId: user!.uid,
        title,
        duration: parseInt(duration),
        date: Timestamp.now(),
      });
      alert("Workout added!");
      navigation.goBack();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card} mode="outlined">
        <Card.Title title="Add Workout" titleStyle={styles.cardTitle} />
        <Card.Content>
          <TextInput
            label="Workout Title"
            mode="outlined"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />
          <TextInput
            label="Duration (minutes)"
            mode="outlined"
            value={duration}
            onChangeText={setDuration}
            keyboardType="numeric"
            style={styles.input}
          />
          <Button
            mode="contained"
            buttonColor={colors.primary}
            style={styles.addButton}
            onPress={handleAdd}
          >
            Add Workout
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F9FAFB" },
  card: {
    padding: 10,
    borderRadius: 12,
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 20,
  },
  input: {
    marginBottom: 12,
    backgroundColor: "white",
  },
  addButton: {
    marginTop: 10,
    borderRadius: 8,
    paddingVertical: 6,
  },
});
 