import { Timestamp } from "firebase/firestore";
import { OMDB_KEY } from "../config";
import { toSearchString } from "../utils/helpers";

export const getMovieFromOmdb = async (title: string, year: string) => {
  const omdbUrl = `https://www.omdbapi.com/?t=${toSearchString(
    title
  )}&y=${year}&plot=full&apikey=${OMDB_KEY}`;

  const res = await fetch(omdbUrl);

  const json = await res.json();

  return json.Response === "True"
    ? {
        title: json.Title,
        year: json.Year,
        genre: json.Genre,
        director: json.Director,
        actors: json.Actors,
        plot: json.Plot,
        ratings: json.Ratings,
        poster: json.Poster,
      }
    : null;
};
