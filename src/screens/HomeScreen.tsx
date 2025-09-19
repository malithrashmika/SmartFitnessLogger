import React, { useEffect, useState, useContext } from "react";
import { View, FlatList, StyleSheet, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { getUserWorkouts, deleteWorkout, Workout } from "../services/workoutService";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { Button, Text, Card, useTheme } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";

export default function HomeScreen() {
  const { user } = useContext(AuthContext);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<any>();
  const theme = useTheme();
  const colors = theme.colors;

  useFocusEffect(
    React.useCallback(() => {
      if (user) fetchWorkouts();
    }, [user])
  );

  const fetchWorkouts = async () => {
    setLoading(true);
    try {
      const data = await getUserWorkouts(user!.uid);
      setWorkouts(data);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.surfaceVariant }]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
     <ScreenWrapper>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>My Workouts</Text>
      <Button
        mode="contained"
        buttonColor={colors.primary}
        style={{ marginBottom: 10 }}
        onPress={() => navigation.navigate("AddWorkout")}
      >
        Add New Workout
      </Button>

      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id!}
        renderItem={({ item }) => (
          <Card style={{ padding: 15, marginBottom: 10 }}>
            <Text style={{ fontWeight: "bold", color: colors.onSurface }}>{item.title}</Text>
            <Text style={{ color: colors.onSurface }}>Duration: {item.duration} mins</Text>
            <Text style={{ color: colors.onSurface }}>
              Date: {item.date.toDate().toLocaleDateString()}
            </Text>

            <View style={{ flexDirection: "row", marginTop: 10 }}>
              <Button onPress={() => navigation.navigate("EditWorkout", { workout: item })}>
                Edit
              </Button>
              <View style={{ width: 10 }} />
              <Button
                mode="contained"
                buttonColor={colors.error}
                onPress={() =>
                  Alert.alert("Confirm Delete", "Are you sure?", [
                    { text: "Cancel" },
                    {
                      text: "Delete",
                      style: "destructive",
                      onPress: async () => {
                        await deleteWorkout(item.id!);
                        fetchWorkouts();
                      },
                    },
                  ])
                }
              >
                Delete
              </Button>
            </View>
          </Card>
        )}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
