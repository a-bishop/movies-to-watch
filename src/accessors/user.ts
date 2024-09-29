import {
  getDocs,
  query,
  collection,
  Firestore,
  addDoc,
  limit,
  where,
  doc,
  updateDoc,
} from "firebase/firestore";
import { GUEST } from "../utils/constants";

export const getUsersAndWatchListFromDB = async (
  db: Firestore,
  currUser: string
) => {
  console.debug("getting users and current user watchlist");

  let users: string[] = [];
  let watchList: string[] = [];

  if (currUser !== GUEST) {
    const wl = localStorage.getItem("watchList");
    if (wl) {
      watchList = JSON.parse(wl);
    }
  }

  const usersSnap = await getDocs(query(collection(db, "users")));

  usersSnap.forEach((user) => {
    const { displayName, watchList: watchListForUser, isActive } = user.data();
    if (isActive && displayName) {
      users.push(displayName);
    }
    if (currUser === displayName && watchListForUser?.length) {
      watchList = watchListForUser;
    }
  });

  return { users, watchList };
};

export const getUserIdFromDB = async (db: Firestore, currUser: string) => {
  const snap = await getDocs(
    query(
      collection(db, "users"),
      where("displayName", "==", currUser),
      limit(1)
    )
  );

  if (snap.empty) {
    const res = await addDoc(collection(db, "users"), {
      displayName: currUser,
      isActive: false,
    });
    return res.id;
  }

  return snap.docs[0].id;
};

export const updateWatchListInDB = async (
  db: Firestore,
  userId: string,
  watchList: string[]
) => {
  const userDoc = doc(db, "users", userId);

  if (!userDoc) {
    console.error(`User with id ${userId} not found`);
    return;
  }

  await updateDoc(userDoc, { watchList });
  localStorage.setItem("watchList", JSON.stringify(watchList));
};
