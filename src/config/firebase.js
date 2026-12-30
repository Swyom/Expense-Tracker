import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth'; 
import { initializeFirestore, getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyDAyvTSWXzn6b-bpPh_AM23Wr_Ks_99KxU",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "smartexpences.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "smartexpences",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "smartexpences.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "597628302867",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:597628302867:web:0dc127c42fe1f0842771e6",
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-7E4W4567KN"
};

let app;
let auth;
let db;

// Prevent double-initialization during Expo Fast Refresh
if (getApps().length === 0) {
  // If no app exists, initialize it normally with AsyncStorage
  app = initializeApp(firebaseConfig);
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
  db = initializeFirestore(app, {
    experimentalForceLongPolling: true
  });
} else {
  // If app already exists, just grab the existing instance
  app = getApp();
  auth = getAuth(app);
  db = getFirestore(app);
}

export { auth, db };