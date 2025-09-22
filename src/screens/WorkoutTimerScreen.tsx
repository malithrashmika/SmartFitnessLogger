import React, { useState, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, Button } from "react-native-paper";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function WorkoutTimerScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { duration } = route.params || { duration: 15 }; // default 15 min

  const [timeLeft, setTimeLeft] = useState(duration * 60); // convert to seconds
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Countdown logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current!);
  }, [isRunning]);

  const resetTimer = () => {
    clearInterval(intervalRef.current!);
    setTimeLeft(duration * 60);
    setIsRunning(false);
  };

  // Format mm:ss
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Workout Timer" />
        <Card.Content style={styles.center}>
          <Text variant="displayLarge" style={styles.timerText}>
            {formatTime(timeLeft)}
          </Text>
          <View style={styles.buttons}>
            {!isRunning ? (
              <Button
                mode="contained"
                onPress={() => setIsRunning(true)}
                style={styles.btn}
              >
                Start
              </Button>
            ) : (
              <Button
                mode="outlined"
                onPress={() => setIsRunning(false)}
                style={styles.btn}
              >
                Pause
              </Button>
            )}
            <Button
              mode="contained-tonal"
              onPress={resetTimer}
              style={styles.btn}
            >
              Reset
            </Button>
            <Button
              mode="text"
              onPress={() => navigation.goBack()}
              style={styles.btn}
            >
              Back
            </Button>
          </View>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  card: { paddingVertical: 30 },
  center: { alignItems: "center" },
  timerText: { marginVertical: 20 },
  buttons: { marginTop: 20, width: "100%" },
  btn: { marginVertical: 5 },
});
