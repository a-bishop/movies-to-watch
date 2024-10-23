import {
	Auth,
	createUserWithEmailAndPassword,
	onAuthStateChanged,
	sendEmailVerification,
	sendPasswordResetEmail,
	signInWithEmailAndPassword,
	signOut,
	updateProfile,
} from "firebase/auth";
import { Firestore } from "firebase/firestore";
import { useState } from "react";
import {
	getOrCreateUserForDisplayName,
	getUserByDisplayName,
} from "../accessors/user";
import { Toast } from "../models/Toast";
import { GUEST_USER } from "../utils/constants";

export const useAuth = (
	db: Firestore,
	auth: Auth,
	setToast: (toast: Toast) => void,
	handleDismissModal: () => void
) => {
	const [userId, setUserId] = useState<string | null>(null);
	const [userName, setUserName] = useState<string>(GUEST_USER);

	const isSignedIn = userName !== null && userId !== null;

	const handleSetUser = async (name: string) => {
		setUserName(name);
		try {
			setUserId(await getOrCreateUserForDisplayName(db, name));
		} catch (e) {
			console.error("Error getting or creating firebase user", e);
		}
	};

	const handleUnsetUser = () => {
		setUserName(GUEST_USER);
		setUserId(null);
	};

	onAuthStateChanged(auth, async (user) => {
		console.log("state changed", user);
		if (!userId && user?.emailVerified && user?.displayName) {
			handleSetUser(user.displayName);
		} else if (user === null && userId) {
			handleUnsetUser();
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
		if (userSnap.docs[0]?.exists()) {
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

			if (!user) {
				throw new Error("No user found after sign up");
			}

			await updateProfile(user, {
				displayName: name,
			});

			await sendEmailVerification(user);

			setToast({
				message: "Welcome! We've sent you an email confirmation!",
				type: "alert",
			});

			handleDismissModal();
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

			handleDismissModal();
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
		try {
			await signInWithEmailAndPassword(auth, email, password);
		} catch (err) {
			console.error(err);
			setToast({
				message: "There was an error signing you in. Please try again.",
				type: "error",
			});
			return;
		}

		const user = auth.currentUser;
		if (user && !user.emailVerified) {
			setToast({
				message: "You need to confirm your email before you can sign in",
				type: "warn",
			});
			return;
		}

		handleDismissModal();
	}

	async function handleSignOut() {
		await signOut(auth);
	}

	return {
		currUser: userName,
		firebaseUserId: userId,
		isSignedIn,
		handleSignUp,
		handleSendPasswordReset,
		handleSignIn,
		handleSignOut,
	};
};
