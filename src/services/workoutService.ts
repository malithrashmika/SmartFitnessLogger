import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from "firebase/firestore";

export interface Workout {
  id?: string;
  userId: string;
  title: string;
  duration: number;
  date: Timestamp;
}

// Collection reference
const workoutsRef = collection(db, "workouts");

// Create workout
export const addWorkout = async (workout: Workout) => {
  const docRef = await addDoc(workoutsRef, workout);
  return docRef.id;
};

// Get workouts for a user
export const getUserWorkouts = async (userId: string) => {
  const q = query(workoutsRef, where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Workout[];
};

// Update workout
export const updateWorkout = async (id: string, data: Partial<Workout>) => {
  const docRef = doc(db, "workouts", id);
  await updateDoc(docRef, data);
};

// Delete workout
export const deleteWorkout = async (id: string) => {
  const docRef = doc(db, "workouts", id);
  await deleteDoc(docRef);
};
