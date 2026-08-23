import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAzSSGXfm02qYOyGDxj4o2FFbdLEtkrLK8",
  authDomain: "ridan-inventory.firebaseapp.com",
  projectId: "ridan-inventory",
  storageBucket: "ridan-inventory.firebasestorage.app",
  messagingSenderId: "302549111825",
  appId: "1:302549111825:web:9c145bbb300a9901cf8db0"
};

let app;
try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
} catch (e) {
  console.error("Firebase App initialization failed:", e);
}

let auth;
try {
  if (AsyncStorage) {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });
  } else {
    auth = getAuth(app);
  }
} catch (e) {
  try {
    auth = getAuth(app);
  } catch (err) {
    console.error("Firebase Auth fallback failed:", err);
  }
}

let db;
try {
  db = getFirestore(app);
} catch (e) {
  console.error("Firestore init failed:", e);
}

export { auth, db };
