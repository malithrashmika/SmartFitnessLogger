// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCc1oN4haVmi2nYrDBg8Hb6d7XQ5q7RtmA",
  authDomain: "smartfitneogger.firebaseapp.com",
  projectId: "smartfitneogger",
  storageBucket: "smartfitneogger.firebasestorage.app",
  messagingSenderId: "541740025950",
  appId: "1:541740025950:web:405fb33a81d7c17d1dcccf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
export const db = getFirestore(app);