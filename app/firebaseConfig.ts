// Import the functions you need from the SDKs you need
import { initializeApp,getApps,getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional


const firebaseConfig = {
  apiKey: "AIzaSyBYz42_eCK2ArrOQ5kzZJ_WW-KqYYr8qiY",
  authDomain: "weather-app-rn-48a98.firebaseapp.com",
  projectId: "weather-app-rn-48a98",
  storageBucket: "weather-app-rn-48a98.firebasestorage.app",
  messagingSenderId: "247197345368",
  appId: "1:247197345368:web:90b6ef483f6921f43ecc2d",
  measurementId: "G-NG7PB3VSNL"
};

// Initialize Firebase
const app =
  getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

export const db = getFirestore(app);

