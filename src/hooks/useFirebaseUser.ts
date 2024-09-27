import {
  getDocs,
  query,
  collection,
  where,
  limit,
  addDoc,
  Firestore,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { GUEST } from "../utils/constants";

export const useFirebaseUser = (db: Firestore, currUser: string) => {
  const [firebaseUserId, setFirebaseUserId] = useState<string | null>(null);

  useEffect(() => {
    async function syncUserTable() {
      const snap = await getDocs(
        query(
          collection(db, "users"),
          where("displayName", "==", currUser),
          limit(1)
        )
      );

      if (snap.empty) {
        const doc = await addDoc(collection(db, "users"), {
          displayName: currUser,
          isActive: false,
        });
        setFirebaseUserId(doc.id);
      } else {
        setFirebaseUserId(snap.docs[0].id);
      }
    }

    if (db && firebaseUserId === null && currUser !== GUEST) {
      syncUserTable().catch((e) => console.error(e));
    }
  }, [db, currUser, firebaseUserId]);

  return firebaseUserId;
};
