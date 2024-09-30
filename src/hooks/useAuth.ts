import { Firestore } from "firebase/firestore";
import { Toast } from "../models/Toast";
import {
  getAuth,
  createUserWithEmailAndPassword,
  Auth,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getOrCreateUserForDisplayName,
  getUserByDisplayName,
} from "../accessors/user";
import { useState } from "react";
import { GUEST_USER } from "../utils/constants";

export const useAuth = (
  db: Firestore,
  auth: Auth,
  setToast: (toast: Toast) => void
) => {
  const [currUser, setCurrUser] = useState<string>(GUEST_USER);
  const [firebaseUserId, setFirebaseUserId] = useState<string | null>(null);

  const isSignedIn =
    auth.currentUser !== null && auth.currentUser.emailVerified;

  auth.onAuthStateChanged(async () => {
    if (
      auth.currentUser &&
      auth.currentUser.emailVerified &&
      auth.currentUser.displayName
    ) {
      const displayName = auth.currentUser.displayName;
      setCurrUser(displayName);
      try {
        setFirebaseUserId(await getOrCreateUserForDisplayName(db, displayName));
      } catch (e) {
        console.error("Error getting or creating firebase user", e);
      }
    } else {
      setCurrUser(GUEST_USER);
      setFirebaseUserId(null);
    }
  });

  async function handleSignUp(name: string, email: string, password: string) {
    if (name.length < 3) {
      setToast({
        message: "Your name needs to be at least three letters",
        type: "warn",
      });
      return;
    }

    const userSnap = await getUserByDisplayName(db, name);
    if (userSnap.docs[0].exists()) {
      setToast({
        message:
          "Please add your last initial to your name. A user with your name already exists!",
        type: "warn",
      });
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;

      if (user) {
        await updateProfile(user, {
          displayName: name,
        });

        await sendEmailVerification(user);

        setToast({
          message: "Welcome! We've sent you an email confirmation!",
          type: "alert",
        });
      }
    } catch (err) {
      console.error(err);
      setToast({
        message: "There was an error signing you in. Please try again.",
        type: "error",
      });
    }
  }

  const handleSendPasswordReset = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);

      setToast({
        message: "We've sent you a password reset email",
        type: "alert",
      });
    } catch (err) {
      console.error(err);
      setToast({
        message:
          "There was an error sending the password reset email. Please try again.",
        type: "error",
      });
    }
  };

  async function handleSignIn(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password);

    const user = auth.currentUser;
    if (user && !user.emailVerified) {
      setToast({
        message: "You need to confirm your email before you can sign in",
        type: "warn",
      });
    }
  }

  async function handleSignOut() {
    await signOut(auth);
  }

  return {
    currUser,
    firebaseUserId,
    isSignedIn,
    handleSignUp,
    handleSendPasswordReset,
    handleSignIn,
    handleSignOut,
  };
};
