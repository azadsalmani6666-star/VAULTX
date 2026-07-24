import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export function subscribeToVexaMessages(uid, callback) {
  const q = query(
    collection(db, "vexaMessages"),
    where("uid", "==", uid),
    orderBy("createdAt", "asc")
  );

  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(messages);
  });
}

export async function sendVexaMessage(uid, sender, text, extra = {}) {
  await addDoc(collection(db, "vexaMessages"), {
    uid,
    sender,
    text,
    ...extra,
    createdAt: serverTimestamp(),
  });
}

export async function clearVexaMessages(uid) {
  const q = query(collection(db, "vexaMessages"), where("uid", "==", uid));
  const snapshot = await getDocs(q);

  const deletePromises = snapshot.docs.map((docSnap) =>
    deleteDoc(docSnap.ref)
  );

  await Promise.all(deletePromises);
}