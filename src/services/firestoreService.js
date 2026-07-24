import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

const documentsRef = collection(db, "documents");

// ==========================
// Add Document
// ==========================

export const addDocument = async (documentData) => {
  return await addDoc(documentsRef, {
    ...documentData,
    uploadedAt: serverTimestamp(),
  });
};

// ==========================
// Get User Documents
// ==========================

export const getUserDocuments = async (uid) => {
  const q = query(documentsRef, where("uid", "==", uid));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// ==========================
// Get Documents By Folder
// ==========================

export const getDocumentsByFolder = async (uid, folderId) => {
  const q = query(
    documentsRef,
    where("uid", "==", uid),
    where("folderId", "==", folderId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// ==========================
// Get Favourite Documents
// ==========================

export const getFavouriteDocuments = async (uid) => {
  const q = query(
    documentsRef,
    where("uid", "==", uid),
    where("favorite", "==", true)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// ==========================
// Delete Document
// ==========================

export const deleteDocument = async (id) => {
  await deleteDoc(doc(db, "documents", id));
};

// ==========================
// Toggle Favourite
// ==========================

export const toggleFavorite = async (id, currentStatus) => {
  const documentRef = doc(db, "documents", id);

  await updateDoc(documentRef, {
    favorite: !currentStatus,
  });
};