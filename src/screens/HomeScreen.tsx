import React, { useContext, useState, useCallback } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { ActivityIndicator, Text, Button, Card, IconButton } from "react-native-paper";
import { AuthContext } from "../context/AuthContext";
import { getUserWorkouts, deleteWorkout, Workout } from "../services/workoutService";
import { colors } from "./theme";

export default function HomeScreen() {
  const { user } = useContext(AuthContext);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<any>();

  // Fetch workouts on focus
  useFocusEffect(
    useCallback(() => {
      if (user) fetchWorkouts();
    }, [user])
  );

  const fetchWorkouts = async () => {
    setLoading(true);
    try {
      const data = await getUserWorkouts(user!.uid);
      setWorkouts(data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        My Workouts
      </Text>

      <Button
        mode="contained"
        buttonColor={colors.primary}
        style={styles.addButton}
        onPress={() => navigation.navigate("AddWorkout")}
      >
        Add New Workout
      </Button>

      {workouts.length === 0 ? (
        <Text style={{ marginTop: 20 }}>No workouts yet. Add one!</Text>
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id!}
          renderItem={({ item }) => (
            <Card style={styles.card} mode="outlined">
              <Card.Title
                title={item.title}
                titleStyle={{ fontWeight: "bold" }}
                right={(props) => (
                  <View style={{ flexDirection: "row" }}>
                    <IconButton
                      {...props}
                      icon="pencil"
                      onPress={() => navigation.navigate("EditWorkout", { workout: item })}
                    />
                    <IconButton
                      {...props}
                      icon="delete"
                      iconColor="red"
                      onPress={async () => {
                        await deleteWorkout(item.id!);
                        fetchWorkouts();
                      }}
                    />
                  </View>
                )}
              />
              <Card.Content>
                <Text>⏱ {item.duration} mins</Text>
                <Text>📅 {item.date.toDate().toLocaleDateString()}</Text>
              </Card.Content>
            </Card>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#F9FAFB",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  addButton: {
    marginBottom: 15,
    borderRadius: 8,
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
  },
});
