// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAOJETPGekfgkJSIGwWKO0r-IPJ5-RMtAs",
  authDomain: "bill-managment-project.firebaseapp.com",
  projectId: "bill-managment-project",
  storageBucket: "bill-managment-project.firebasestorage.app",
  messagingSenderId: "754385595252",
  appId: "1:754385595252:web:0ac942d33f673737941a21"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);