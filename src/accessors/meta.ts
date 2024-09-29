import { Firestore, doc, updateDoc } from "firebase/firestore";

export const updateMetaLastUpdated = async (
  db: Firestore,
  key: string,
  time: Date
) => {
  const lastUpdatedDoc = doc(db, "meta", "lastUpdated");

  await updateDoc(lastUpdatedDoc, {
    [key]: time,
  });

  localStorage.setItem(`${key}LastUpdatedAt`, JSON.stringify(time));
};
