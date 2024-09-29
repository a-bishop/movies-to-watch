import { useState, useEffect } from "react";
import { Firestore } from "firebase/firestore";
import { Auth } from "firebase/auth"; // Import the 'Auth' type
import { GUEST } from "../utils/constants";
import {
  getUserIdFromDB,
  getUsersAndWatchListFromDB,
  updateWatchListInDB,
} from "../accessors/user";
import { Toast } from "../models/Toast";

export const useUserData = (
  db: Firestore,
  auth: Auth,
  setToast: (toast: Toast) => void
) => {
  const [currUser, setCurrUser] = useState<string>(GUEST);
  const [firebaseUserId, setFirebaseUserId] = useState<string | null>(null);
  const [users, setUsers] = useState<string[] | null>(null);
  const [watchList, setWatchList] = useState<string[]>([]);

  const isSignedIn =
    auth.currentUser !== null && auth.currentUser.emailVerified;

  auth.onAuthStateChanged(async () => {
    if (auth.currentUser && auth.currentUser.emailVerified) {
      const displayName = auth.currentUser.displayName ?? GUEST;
      setCurrUser(displayName);
      try {
        setFirebaseUserId(await getUserIdFromDB(db, displayName));
      } catch (e) {
        console.error("Error getting user", e);
      }
    }
  });

  // Get Users and WatchList on component mount
  useEffect(() => {
    const getUserDataAsync = async () => {
      try {
        const data = await getUsersAndWatchListFromDB(db, currUser);
        setUsers(data.users);
        setWatchList(data.watchList);
      } catch (e) {
        console.error("Error getting users and watchlist", e);
      }
    };

    if (db && users === null) {
      getUserDataAsync();
    }
  }, [db, currUser]);

  const addTitleToWatchList = async (title: string) => {
    if (watchList.includes(title)) {
      setToast({
        message: `${title} is already in your watchlist!`,
        type: "warn",
      });
      return;
    }

    if (!firebaseUserId) {
      console.error("Firebase user id not found");
      return;
    }

    try {
      updateWatchListInDB(db, firebaseUserId, watchList);
      const newWatchList = [...watchList];
      newWatchList.push(title);
      setWatchList(newWatchList);
      setToast({
        message: `${title} was added to your watchlist!`,
        type: "alert",
      });
    } catch (e) {
      setToast({
        message: `Hmm, something went wrong...`,
        type: "error",
      });
      console.error("Error adding movie to watchlist", e);
    }
  };

  return { users, isSignedIn, currUser, watchList, addTitleToWatchList };
};
