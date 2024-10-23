import { Firestore } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
	getUsersAndWatchListFromDB,
	updateWatchListInDB,
} from "../accessors/user";
import { Toast } from "../models/Toast";

export const useUserData = (
	db: Firestore,
	currUser: string,
	firebaseUserId: string | null,
	setToast: (toast: Toast) => void
) => {
	const [users, setUsers] = useState<string[] | null>(null);
	const [watchList, setWatchList] = useState<string[]>([]);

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

	// Save watchList to localStorage
	useEffect(() => {
		localStorage.setItem("watchList", JSON.stringify(watchList));
	}, [watchList]);

	// Save users in localStorage
	useEffect(() => {
		localStorage.setItem("users", JSON.stringify(users));
	}, [users]);

	return {
		users,
		watchList,
		addTitleToWatchList,
		removeTitleFromWatchList,
	};
};
