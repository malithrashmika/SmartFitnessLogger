import React, { useState, useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Card, Text, ProgressBar, Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  // Mock stats (later fetch from your backend / context)
  const [todayWorkouts, setTodayWorkouts] = useState(2);
  const [todayMinutes, setTodayMinutes] = useState(45);
  const [weeklyProgress, setWeeklyProgress] = useState(0.6); // 60% of weekly goal

  useEffect(() => {
    // TODO: Fetch real summary & progress from your data
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Today’s Summary */}
      <Card style={styles.card}>
        <Card.Title title="Today's Summary" />
        <Card.Content>
          <Text variant="bodyLarge">Workouts Planned: {todayWorkouts}</Text>
          <Text variant="bodyLarge">Total Duration: {todayMinutes} mins</Text>
        </Card.Content>
      </Card>

      {/* Progress Overview */}
      <Card style={styles.card}>
        <Card.Title title="Weekly Progress" />
        <Card.Content>
          <Text variant="bodyLarge">Goal Completion: {(weeklyProgress * 100).toFixed(0)}%</Text>
          <ProgressBar progress={weeklyProgress} style={styles.progress} />
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.card}>
        <Card.Title title="Quick Actions" />
        <Card.Content>
          <Button
            mode="contained"
            style={styles.button}
            onPress={() => navigation.navigate("AddWorkout")}
          >
            Add Workout
          </Button>
          <Button
            mode="outlined"
            style={styles.button}
            onPress={() => navigation.navigate("WorkoutList")}
          >
            View Workouts
          </Button>
          <Button
            mode="contained-tonal"
            style={styles.button}
            onPress={() => navigation.navigate("WorkoutTimer", { duration: 15 })}
          >
            Start Quick 15m Timer
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  progress: {
    marginTop: 8,
    height: 8,
    borderRadius: 4,
  },
  button: {
    marginVertical: 6,
  },
});
