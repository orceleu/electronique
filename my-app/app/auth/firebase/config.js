// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBBk35zA3gVh9DYQ3Sf8Bd4yDk5IRITRm8",
  authDomain: "elecronique-42335.firebaseapp.com",
  projectId: "elecronique-42335",
  storageBucket: "elecronique-42335.firebasestorage.app",
  messagingSenderId: "289941927959",
  appId: "1:289941927959:web:a28c857139f4666c67c452",
  measurementId: "G-PGV109QGSL",
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp;
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
