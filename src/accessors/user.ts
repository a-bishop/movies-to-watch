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
import { GUEST_USER } from "../utils/constants";

export const getUsersAndWatchListFromDB = async (
  db: Firestore,
  currUser: string
) => {
  console.debug("getting users and current user watchlist");

  let users: string[] = [];
  let watchList: string[] = [];

  const wl = localStorage.getItem("watchList");
  if (wl) {
    watchList = JSON.parse(wl);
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

export const getUserByDisplayName = (db: Firestore, displayName: string) => {
  return getDocs(
    query(
      collection(db, "users"),
      where("displayName", "==", displayName),
      limit(1)
    )
  );
};

export const getOrCreateUserForDisplayName = async (
  db: Firestore,
  currUser: string
) => {
  const snap = await getUserByDisplayName(db, currUser);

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
};
