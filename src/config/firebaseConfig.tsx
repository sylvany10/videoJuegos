
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCpbw0ZjmYcWx32Q-11KFF0skSU4eg6hpw",
  authDomain: "videojuegos-5c0c6.firebaseapp.com",
  projectId: "videojuegos-5c0c6",
  storageBucket: "videojuegos-5c0c6.firebasestorage.app",
  messagingSenderId: "675543718896",
  appId: "1:675543718896:web:3da0d8b55540a86448db35",
  databaseURL:"https://videojuegos-5c0c6-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
//export const auth = getAuth(firebase);
export const auth = initializeAuth(firebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
// Initialize Realtime Database and get a reference to the service
export const dbRealTime = getDatabase(firebase);