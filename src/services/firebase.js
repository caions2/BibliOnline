import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD9Ul--4J1eEVk5v92rcuRG-tiooDFvZrg",
  authDomain: "biblionline-2e8dd.firebaseapp.com",
  projectId: "biblionline-2e8dd",
  storageBucket: "biblionline-2e8dd.firebasestorage.app",
  messagingSenderId: "306638419246",
  appId: "1:306638419246:web:5d61984a713791831c36bf",
  measurementId: "G-0WD8RYM9QZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
