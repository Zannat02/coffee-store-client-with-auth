// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB6x_l8E6nGgRTEdomiS3I19UibaEVrRyA",
  authDomain: "coffee-store-app-f27bb.firebaseapp.com",
  projectId: "coffee-store-app-f27bb",
  storageBucket: "coffee-store-app-f27bb.firebasestorage.app",
  messagingSenderId: "585885686600",
  appId: "1:585885686600:web:c9c5c473e5e9756d88317d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);