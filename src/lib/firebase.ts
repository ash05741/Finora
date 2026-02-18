import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDAt0JGJe2xBN9qGvvSKqmvaCKgj-SxNHo",
  authDomain: "finora-saas.firebaseapp.com",
  projectId: "finora-saas",
  storageBucket: "finora-saas.firebasestorage.app",
  messagingSenderId: "878959086123",
  appId: "1:878959086123:web:4aad64c3a51cb08aaa386e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app) 
export const db = getFirestore(app)