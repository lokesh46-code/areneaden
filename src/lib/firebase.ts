// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4fDUal7sc1Shi5uYCVS0bgNd3-zws6wg",
  authDomain: "areneaden.firebaseapp.com",
  projectId: "areneaden",
  storageBucket: "areneaden.firebasestorage.app",
  messagingSenderId: "288934221517",
  appId: "1:288934221517:web:7a0efb36343fd17b9e3b84",
  databaseURL: "https://areneaden-default-rtdb.asia-southeast1.firebasedatabase.app/",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const rtdb = getDatabase(app);

export default app;
