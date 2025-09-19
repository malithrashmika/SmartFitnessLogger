// src/navigation/AppNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeScreen from "../screens/HomeScreen";
import AddWorkoutScreen from "../screens/AddWorkoutScreen";
import EditWorkoutScreen from "../screens/EditWorkoutScreen";
import ProfileScreen from "../screens/ProfileScreen";
import WorkoutListScreen from "../screens/WorkoutListScreen";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  AddWorkout: undefined;
  EditWorkout: { workout: any } | undefined;
  WorkoutList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          if (route.name === "Home")
            return <Ionicons name="home-outline" size={size} color={color} />;
          if (route.name === "Workouts")
            return <Ionicons name="list-outline" size={size} color={color} />;
          if (route.name === "Profile")
            return <Ionicons name="person-outline" size={size} color={color} />;
          return null;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Workouts" component={WorkoutListScreen} options={{ title: "Workouts" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      {/* MainTabs contains the tabbed screens */}
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      {/* Screens that are presented by the root stack (can be opened from tabs via navigation) */}
      <Stack.Screen name="WorkoutList" component={WorkoutListScreen} options={{ title: "Workouts" }} />
      <Stack.Screen name="AddWorkout" component={AddWorkoutScreen} options={{ title: "Add Workout" }} />
      <Stack.Screen name="EditWorkout" component={EditWorkoutScreen} options={{ title: "Edit Workout" }} />
    </Stack.Navigator>
  );
}
