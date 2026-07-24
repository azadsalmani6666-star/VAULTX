import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
  deleteDoc,
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

const folderRef = collection(db, "folders");

// ==========================
// Create Folder
// ==========================

export const createFolder = async (uid, folderName) => {
  return await addDoc(folderRef, {
    uid,
    name: folderName,
    createdAt: serverTimestamp(),
  });
};

// ==========================
// Get User Folders
// ==========================

export const getFolders = async (uid) => {
  const q = query(folderRef, where("uid", "==", uid));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// ==========================
// Get Single Folder
// ==========================

export const getFolderById = async (id) => {
  const docRef = doc(db, "folders", id);

  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  return {
    id: docSnap.id,
    ...docSnap.data(),
  };
};

// ==========================
// Delete Folder
// ==========================

export const deleteFolder = async (id) => {
  await deleteDoc(doc(db, "folders", id));
};