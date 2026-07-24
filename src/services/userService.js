import {
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

const usersRef = collection(db, "users");

// ==========================
// Check Username Availability
// ==========================

export const isUsernameAvailable = async (username) => {
  const q = query(
    usersRef,
    where("username", "==", username.toLowerCase())
  );

  const snapshot = await getDocs(q);

  return snapshot.empty;
};

// ==========================
// Save User Profile
// ==========================

export const saveUserProfile = async ({
  uid,
  fullName,
  email,
  username,
}) => {
  await setDoc(doc(db, "users", uid), {
    uid,
    fullName,
    email,
    username: username.toLowerCase(),
    profileImage: "",
    createdAt: serverTimestamp(),
  });
};

// ==========================
// Update Profile Photo
// ==========================

export const updateProfilePhoto = async (uid, photoUrl) => {
  await updateDoc(doc(db, "users", uid), {
    profileImage: photoUrl,
  });
};