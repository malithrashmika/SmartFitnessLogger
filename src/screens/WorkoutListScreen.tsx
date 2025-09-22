
import React, { useContext, useState, useCallback } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { Text, Card, IconButton, FAB, ActivityIndicator } from "react-native-paper";
import { AuthContext } from "../context/AuthContext";
import { getUserWorkouts, deleteWorkout, Workout } from "../services/workoutService";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import ScreenWrapper from "../components/ScreenWrapper";

export default function WorkoutListScreen() {
  const { user } = useContext(AuthContext);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<any>();

  const fetchWorkouts = async () => {
    setLoading(true);
    try {
      const data = await getUserWorkouts(user!.uid);
      setWorkouts(data);
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (user) fetchWorkouts();
    }, [user])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating={true} size="large" />
      </View>
    );
  }

  return (
    <ScreenWrapper>
      {workouts.length === 0 ? (
        <View style={styles.center}>
          <Text>No workouts yet. Add one!</Text>
        </View>
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id!}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Card.Title
                title={item.title}
                subtitle={`Duration: ${item.duration} mins\nDate: ${item.date.toDate().toLocaleDateString()}`}
                right={(props) => (
                  <>
                    <IconButton
                      {...props}
                      icon="pencil"
                      onPress={() => navigation.navigate("EditWorkout", { workout: item })}
                    />
                    <IconButton
                      {...props}
                      icon="delete"
                      onPress={async () => {
                        await deleteWorkout(item.id!);
                        fetchWorkouts();
                      }}
                    />
                  </>
                )}
              />
            </Card>
          )}
        />
      )}

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate("AddWorkout")}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: { marginBottom: 10 },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
