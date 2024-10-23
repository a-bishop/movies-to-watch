import { IMovie } from "../models/IMovie";
import { toSearchString } from "./helpers";

export const createYoutubeSearchLink = ({
  title,
  year,
  director,
  actors,
}: Pick<IMovie, "title" | "year" | "director" | "actors">) => {
  const releaseYear = year.substr(-4, 4);
  let detailSearchString = toSearchString(title);

  if (director !== "N/A") {
    detailSearchString += `+${toSearchString(director ?? "")}`;
  } else {
    detailSearchString += `+${toSearchString(actors ?? "")}`;
  }

  return `https://www.youtube.com/results?search_query=${detailSearchString}+${releaseYear}+english+trailer`;
};
