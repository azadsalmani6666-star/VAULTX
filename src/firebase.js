import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDUBDJxrOp6ooJjHgyvs5AchjV1XBVuZMU",
  authDomain: "vaultx-d8ab9.firebaseapp.com",
  projectId: "vaultx-d8ab9",
  storageBucket: "vaultx-d8ab9.firebasestorage.app",
  messagingSenderId: "947577695858",
  appId: "1:947577695858:web:5439a50cd1f6a178c49ceb"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;