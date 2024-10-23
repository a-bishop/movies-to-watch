import React, { useState } from "react";
import styled from "styled-components";
import checkmark from "../assets/checkmark.png";
import { IMovie } from "../models/IMovie";
import { ADMIN_USER } from "../utils/constants";
import { createYoutubeSearchLink } from "../utils/createYouTubeSearchLink";
import { Title } from "./App.style";
import {
  YouTubeLink,
  PosterContainer,
  Poster,
  Overlay,
  WatchTrailerText,
  Ellipses,
  DeleteButton,
  AddToWatchList,
} from "./Movie.style";

const TRUNCATED_PLOT_NUM_WORDS = 75;

interface Props extends IMovie {
  key?: string;
  className?: string;
  currUser: string;
  handleDeleteMovie: () => void;
  handleAddToWatchList?: () => void;
  handleRemoveFromWatchList?: () => void;
  isSignedIn: boolean;
  isModal?: boolean;
}

const Movie = ({
  className,
  title,
  year,
  genre,
  director,
  actors,
  plot,
  ratings,
  creator,
  currUser,
  poster,
  handleDeleteMovie,
  handleAddToWatchList,
  handleRemoveFromWatchList,
  isSignedIn,
  isModal = false,
}: Props) => {
  const [isPlotExpanded, setIsPlotExpanded] = useState(false);

  const plotWordsArr = plot?.split(" ") ?? [];

  const plotToDisplay = isPlotExpanded
    ? plot
    : plotWordsArr?.splice(0, TRUNCATED_PLOT_NUM_WORDS).join(" ");

  return (
    <div className={className}>
      <div style={{ flex: "1 1 55%" }}>
        <div style={{ display: "flex" }}>
          {isModal && handleRemoveFromWatchList !== undefined && (
            <DeleteButton
              data-testid="removeButton"
              onClick={() => handleRemoveFromWatchList()}
            >
              Remove From Watchlist
            </DeleteButton>
          )}
          {!isModal &&
            isSignedIn &&
            (currUser === ADMIN_USER || currUser === creator) && (
              <DeleteButton
                data-testid="deleteButton"
                onClick={() => handleDeleteMovie()}
              >
                Delete Movie
              </DeleteButton>
            )}
          {!isModal && (
            <AddToWatchList
              data-testid="addButton"
              onClick={handleAddToWatchList}
            >
              Add To Watchlist
            </AddToWatchList>
          )}
        </div>
        <Title>{title}</Title>
        <ul>
          <li>{year}</li>
          {genre !== "N/A" && <li>{genre}</li>}
          {director !== "N/A" && <li>{director}</li>}
          {actors !== "N/A" && <li>{actors}</li>}
        </ul>
        <section>
          {Boolean(plotToDisplay) && plotToDisplay}
          {plotWordsArr.length > TRUNCATED_PLOT_NUM_WORDS && (
            <Ellipses onClick={() => setIsPlotExpanded((curr) => !curr)}>
              <span>{isPlotExpanded ? "^^^" : "..."}</span>
            </Ellipses>
          )}
        </section>
        <div
          style={{
            fontStyle: "italic",
            fontSize: "0.9em",
            width: "200px",
            marginTop: "1em",
            marginBottom: "1em",
          }}
        >
          {ratings?.map((rating) => {
            if (rating.Source === "Internet Movie Database") {
              rating.Source = "IMDb";
            }
            return (
              <div key={rating.Source}>
                {rating.Source} – {rating.Value}
              </div>
            );
          })}
          <br />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontStyle: "normal",
              fontSize: "0.9em",
            }}
          >
            <img alt="checkmark" src={checkmark} style={{ width: "20px" }} />
            &nbsp;Recommended by {creator}
          </div>
        </div>
      </div>
      {poster !== "N/A" && (
        <YouTubeLink
          href={createYoutubeSearchLink({ title, year, director, actors })}
        >
          <PosterContainer>
            <Poster className="poster" alt={title} src={poster} width="180" />
            <Overlay className="overlay">Watch trailer</Overlay>
            <WatchTrailerText>Watch trailer</WatchTrailerText>
          </PosterContainer>
        </YouTubeLink>
      )}
    </div>
  );
};

export default styled(Movie)`
  border: 1px solid gray;
  box-shadow: 3px 4px 10px -6px rgba(0, 0, 0, 0.66);
  padding: 2rem;
  border-radius: 8px;
  background: papayawhip;
  margin: 1rem 0 1rem 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
`;
