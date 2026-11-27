// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { Auth, getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth"
import { Firestore, getFirestore } from "firebase/firestore"
import AsyncStorage from "@react-native-async-storage/async-storage"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvH317-W2NroVyVa3KOzIlCZob52YFXMg",
  authDomain: "lafil-skops-64.firebaseapp.com",
  projectId: "lafil-skops-64",
  storageBucket: "lafil-skops-64.firebasestorage.app",
  messagingSenderId: "726953246643",
  appId: "1:726953246643:web:79c3282c3bc482a559d5c6"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize auth with AsyncStorage Persistence for react native / expo
let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

// Initialize cloud firestore database
const db: Firestore = getFirestore(app);

export { app, auth, db };
