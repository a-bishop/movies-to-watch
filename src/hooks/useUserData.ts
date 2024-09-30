import { useState, useEffect } from "react";
import { Firestore } from "firebase/firestore";
import { Auth } from "firebase/auth"; // Import the 'Auth' type
import { GUEST_USER } from "../utils/constants";
import {
  getOrCreateUserForDisplayName,
  getUsersAndWatchListFromDB,
  updateWatchListInDB,
} from "../accessors/user";
import { Toast } from "../models/Toast";
import { useAuth } from "./useAuth";

export const useUserData = (
  db: Firestore,
  auth: Auth,
  setToast: (toast: Toast) => void
) => {
  const [users, setUsers] = useState<string[] | null>(null);
  const [watchList, setWatchList] = useState<string[]>([]);

  const {
    currUser,
    firebaseUserId,
    isSignedIn,
    handleSignUp,
    handleSendPasswordReset,
    handleSignIn,
    handleSignOut,
  } = useAuth(db, auth, setToast);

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

  const updateWatchList = async (
    title: string,
    newWatchList: string[],
    action: "added to" | "removed from"
  ) => {
    try {
      if (firebaseUserId) {
        updateWatchListInDB(db, firebaseUserId, newWatchList);
      }
      setWatchList(newWatchList);
      setToast({
        message: `${title} was ${action} your watchlist!`,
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

  const addTitleToWatchList = async (title: string) => {
    if (watchList.includes(title)) {
      setToast({
        message: `${title} is already in your watchlist!`,
        type: "warn",
      });
      return;
    }

    const newWatchList = [...watchList, title];
    updateWatchList(title, newWatchList, "added to");
  };

  const removeTitleFromWatchList = async (title: string) => {
    const newWatchList = watchList.filter((t) => t !== title);
    updateWatchList(title, newWatchList, "removed from");
  };

  useEffect(() => {
    localStorage.setItem("watchList", JSON.stringify(watchList));
  }, [watchList]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  return {
    users,
    isSignedIn,
    handleSignUp,
    handleSendPasswordReset,
    handleSignIn,
    handleSignOut,
    currUser,
    watchList,
    addTitleToWatchList,
    removeTitleFromWatchList,
  };
};
