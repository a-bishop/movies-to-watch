import { useEffect, useState } from "react";
import {
  collection,
  doc,
  Firestore,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
} from "firebase/firestore";
import { IMovie } from "../models/IMovie";
import { isDev } from "../utils/constants";
import * as storage from "../storage";
import { getAvgRating } from "../utils/getAvgRating";

export const useMovieData = (db: Firestore) => {
  const [movieData, setMovieData] = useState<IMovie[]>([]);

  useEffect(() => {
    async function checkFreshnessAndFetchMovies() {
      const oldestPossibleTime = new Date(0).getTime();
      const latestPossibleTime = new Date().getTime();

      let storageLastUpdated = JSON.parse(
        storage.local.getItem("moviesLastUpdatedAt") ??
          JSON.stringify(oldestPossibleTime)
      );
      let fbMoviesLastUpdated = latestPossibleTime;

      const lastUpdatedDoc = await getDoc(doc(db, "meta", "lastUpdated"));

      fbMoviesLastUpdated = lastUpdatedDoc.data()?.movies ?? latestPossibleTime;

      if (storageLastUpdated >= fbMoviesLastUpdated) {
        console.debug("movies are up to date");
        const md = storage.local.getItem("movieData");
        if (md) {
          console.debug("setting data from local storage");
          setMovieData([...JSON.parse(md)]);
        }
        return;
      }

      if (isDev) {
        console.log("getting from remote");
      }

      const moviesSnap = await getDocs(
        query(collection(db, "movies"), orderBy("created", "desc"), limit(1))
      );

      let data: IMovie[] = [];
      moviesSnap.forEach((doc) => {
        const docData = doc.data();
        const id = doc.id;
        const avgRating = getAvgRating(docData.ratings);
        const allData = { ...docData, id, avgRating } as IMovie;
        data.push(allData);
      });

      setMovieData(data);
      storage.local.setItem(
        "moviesLastUpdatedAt",
        JSON.stringify(fbMoviesLastUpdated)
      );
    }

    if (db) {
      checkFreshnessAndFetchMovies().catch((e) => console.error(e));
    }
  }, [db]);

  return movieData;
};
