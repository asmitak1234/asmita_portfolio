// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD1kQGTUqBFx-rY7oh5uhVs0KG3lHOh49o",
  authDomain: "asmita-portfolio-5c4a8.firebaseapp.com",
  projectId: "asmita-portfolio-5c4a8",
  storageBucket: "asmita-portfolio-5c4a8.firebasestorage.app",
  messagingSenderId: "490284279599",
  appId: "1:490284279599:web:e6453d029876c19ac9e3da",
  measurementId: "G-PXSTFB28PR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);