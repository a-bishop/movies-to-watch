import { useEffect, useState } from "react";
import { Firestore, Timestamp } from "firebase/firestore";
import { IMovie } from "../models/IMovie";
import { capitalize } from "../utils/helpers";
import { getMovieFromOmdb } from "../services/omdb";
import {
  addNewMovieToDB,
  deleteMovieFromDB,
  getAllMoviesFromDB,
} from "../accessors/movie";
import { Toast } from "../models/Toast";

export const useMovieData = (
  db: Firestore,
  sortSelected: string,
  setToast: (toast: Toast) => void
) => {
  const [movies, setMovies] = useState<IMovie[] | null>(null);

  const movieTitles = movies?.map((m) => m.title) ?? [];

  const addMovie = async (title: string, year: string, currUser: string) => {
    if (movieTitles.includes(capitalize(title))) {
      setToast({
        message: `${title} is already added!`,
        type: "warn",
      });
      return;
    }

    try {
      const movie = await getMovieFromOmdb(title, year);
      if (!movie) {
        setToast({
          message: `${title} not found!`,
          type: "warn",
        });
        return;
      }
      const newMovie = await addNewMovieToDB(db, {
        ...movie,
        created: Timestamp.now(),
        creator: currUser,
      });
      setMovies([newMovie, ...(movies ?? [])]);
      setToast({
        message: `${title} added!`,
        type: "alert",
      });
    } catch (e) {
      setToast({
        message: `Hmm, something went wrong...`,
        type: "error",
      });
      console.error("Error adding movie", e);
    }
  };

  const deleteMovie = async (movieId: string) => {
    try {
      await deleteMovieFromDB(db, movieId);
      setMovies((movies ?? []).filter((movie) => movie.id !== movieId));
      setToast({
        message: `Movie removed!`,
        type: "alert",
      });
    } catch (e) {
      setToast({
        message: `Hmm, something went wrong...`,
        type: "error",
      });
      console.error("Error adding movie", e);
    }
  };

  // Initial data fetch
  useEffect(() => {
    const getMovieDataAsync = async () => {
      try {
        setMovies(await getAllMoviesFromDB(db));
      } catch (e) {
        console.error("Error getting movies", e);
      }
    };

    if (db && movies === null) {
      getMovieDataAsync();
    }
  }, [db]);

  // Sorting logic
  useEffect(() => {
    if (movies?.length) {
      let moviesCopy = [...movies];
      switch (sortSelected) {
        case "dateAdded":
          moviesCopy.sort((a, b) =>
            a.created.seconds > b.created.seconds ? -1 : 1
          );
          setMovies(moviesCopy);
          break;
        case "releaseYear":
          moviesCopy.sort((a, b) => (a.year > b.year ? -1 : 1));
          setMovies(moviesCopy);
          break;
        case "title":
          moviesCopy.sort((a, b) => (a.title > b.title ? 1 : -1));
          setMovies(moviesCopy);
          break;
        case "avgRating":
          moviesCopy.sort((a, b) =>
            parseFloat(a?.avgRating ?? "0.0") >
            parseFloat(b?.avgRating ?? "0.0")
              ? -1
              : 1
          );
          setMovies(moviesCopy);
          break;
        default:
          break;
      }
    }
  }, [sortSelected]);

  useEffect(() => {
    if (movies?.length) {
      localStorage.setItem("movieData", JSON.stringify(movies));
    }
  }, [movies]);

  return { movies, movieTitles, addMovie, deleteMovie };
};
