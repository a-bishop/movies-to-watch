import {
  getDoc,
  doc,
  getDocs,
  query,
  collection,
  orderBy,
  limit,
  Firestore,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { IMovie } from "../models/IMovie";
import { getAvgRating } from "../utils/getAvgRating";
import { updateMetaLastUpdated } from "./meta";

export const getAllMoviesFromDB = async (db: Firestore) => {
  const oldestPossibleTime = new Date(0).getTime();
  const latestPossibleTime = new Date().getTime();

  let storageLastUpdated = JSON.parse(
    localStorage.getItem("moviesLastUpdatedAt") ??
      JSON.stringify(oldestPossibleTime)
  );

  const fbMoviesLastUpdated: Date =
    (await getDoc(doc(db, "meta", "lastUpdated"))).data()?.movies ??
    latestPossibleTime;

  if (storageLastUpdated >= fbMoviesLastUpdated) {
    console.debug("movies are up to date");
    const md = localStorage.getItem("movieData");
    return md ? JSON.parse(md) : [];
  }

  console.debug("getting movie data from remote");

  const moviesSnap = await getDocs(
    query(collection(db, "movies"), orderBy("created", "desc"), limit(1))
  );

  let movieData: IMovie[] = [];
  moviesSnap.forEach((doc) => {
    const docData = doc.data();
    const id = doc.id;
    const avgRating = getAvgRating(docData.ratings);
    const allData = { ...docData, id, avgRating } as IMovie;
    movieData.push(allData);
  });

  if (fbMoviesLastUpdated) {
    localStorage.setItem(
      "moviesLastUpdatedAt",
      JSON.stringify(fbMoviesLastUpdated)
    );
  }

  return movieData;
};

export const addNewMovieToDB = async (db: Firestore, movie: IMovie) => {
  const moviesCollection = collection(db, "movies");
  const newMovieDoc = await addDoc(moviesCollection, movie);
  await updateMetaLastUpdated(db, "movies", new Date());

  const newMovie = {
    ...movie,
    id: newMovieDoc.id,
    avgRating: getAvgRating(movie.ratings),
  };

  return newMovie;
};

export const deleteMovieFromDB = async (db: Firestore, movieId: string) => {
  await deleteDoc(doc(db, "cities", movieId));
  await updateMetaLastUpdated(db, "movies", new Date());
};
