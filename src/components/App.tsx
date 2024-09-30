import React, { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";
import * as config from "../config";
import { getApps, getApp, initializeApp, FirebaseApp } from "@firebase/app";
import { getFirestore } from "@firebase/firestore";
import { getAuth } from "@firebase/auth";
import Movie from "./Movie";
import AddMovie from "./AddMovie";
import {
  NoWatchListMsg,
  MessageContainer,
  TitleContainer,
  FlexHeader,
  SignInSignUpWrapper,
  SignOut,
  Search,
  WelcomeMsg,
  WatchListContainer,
  DownArrow,
  ModalContainer,
  Flex,
  Title,
  SortFlex,
  Sort,
  SelectMenuTitle,
  Select,
  Main,
} from "./App.style";
import CustomModal from "./CustomModal";
import ScrollArrow from "./ScrollArrow";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
import ToggleContent from "./ToggleContent";
import { useMovieData } from "../hooks/useMovieData";
import { useUserData } from "../hooks/useUserData";
import { Toast } from "../models/Toast";
import { useToast } from "../hooks/useToast";
import { regEx } from "../utils/helpers";

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(config.FIREBASE);
} else {
  app = getApp(); // if already initialized, use that one
}
const db = getFirestore(app);
const auth = getAuth(app);

const App = () => {
  // input state
  const [sortSelected, setSortSelected] = useState("");
  const [filterSelected, setFilterSelected] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [shouldArrowAnimate, setShouldArrowAnimate] = useState(false);
  const [shouldDismissModal, setShouldDismissModal] = useState(false);

  const { toast, handleSetToast } = useToast();
  const { movies, addMovie, deleteMovie } = useMovieData(
    db,
    sortSelected,
    handleSetToast
  );

  const {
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
  } = useUserData(db, auth, handleSetToast);

  const isLoading = movies === null || users === null;

  useEffect(() => {
    shouldDismissModal && setShouldDismissModal(false);
  }, [shouldDismissModal]);

  const mainData = isLoading
    ? []
    : movies?.filter(
        (movie) =>
          regEx(searchTerm).test(movie.title) &&
          (filterSelected === "" || movie.creator === filterSelected)
      );

  return (
    <div className="App">
      {toast && (
        <MessageContainer type={toast.type}>
          <span>{toast.message}</span>
        </MessageContainer>
      )}
      <TitleContainer className="titleContainer">
        <FlexHeader>
          {isSignedIn && (
            <SignInSignUpWrapper>
              <SignOut onClick={handleSignOut}>Sign Out</SignOut>
            </SignInSignUpWrapper>
          )}

          {!isSignedIn && (
            <SignInSignUpWrapper>
              <SignInForm
                passwordReset={handleSendPasswordReset}
                handleSignIn={handleSignIn}
                modalDismiss={shouldDismissModal}
              />
              or
              <SignUpForm
                modalDismiss={shouldDismissModal}
                handleSignUp={handleSignUp}
              />
            </SignInSignUpWrapper>
          )}
          <Search
            type="text"
            name="Search"
            placeholder="Search for a title"
            value={searchTerm}
            onChange={(e) => {
              // prevent regex failures by removing '\' chars
              const s = (e.target.value ?? "").replaceAll("\\", "");
              setSearchTerm(s);
            }}
          />
          <WelcomeMsg>&nbsp;Hello, {currUser}</WelcomeMsg>
          <ToggleContent
            toggle={(show: () => void) => (
              <div onClick={() => setShouldArrowAnimate(true)}>
                <WatchListContainer onClick={show}>
                  <h4 style={{ margin: "0 0.5rem 0 0" }}>My watchlist</h4>
                  <p>
                    <DownArrow animate={shouldArrowAnimate}></DownArrow>
                  </p>
                </WatchListContainer>
              </div>
            )}
            content={(hide: () => void) => (
              <CustomModal
                modalDismissedCallback={() => setShouldArrowAnimate(false)}
                hide={hide}
                override={shouldDismissModal}
              >
                <ModalContainer>
                  {watchList.length ? (
                    movies
                      ?.filter((movie) => watchList.includes(movie.title))
                      ?.map((movie) => (
                        <Movie
                          key={movie.id}
                          {...movie}
                          currUser={currUser}
                          handleDeleteMovie={() =>
                            deleteMovie(movie.id as string)
                          }
                          handleRemoveFromWatchList={() =>
                            removeTitleFromWatchList(movie.title)
                          }
                          isSignedIn={isSignedIn}
                          isModal={true}
                        ></Movie>
                      ))
                  ) : (
                    <NoWatchListMsg>
                      You have not yet added any movies to your watchlist.
                    </NoWatchListMsg>
                  )}
                </ModalContainer>
              </CustomModal>
            )}
          />
        </FlexHeader>
        <FlexHeader>
          <Flex>
            <Title data-testid="title">Movies to watch</Title>
            <SortFlex>
              <Sort>
                <SelectMenuTitle data-testid="editorsPicksTitle">
                  Editors' Picks:
                </SelectMenuTitle>
                <Select onChange={(e) => setFilterSelected(e.target.value)}>
                  <option value="">All</option>
                  {users?.map((user) => (
                    <option key={user} value={user}>
                      {user}
                    </option>
                  ))}
                </Select>
              </Sort>
              <Sort>
                <SelectMenuTitle data-testid="sortTitle">
                  Sort by:
                </SelectMenuTitle>
                <Select onChange={(e) => setSortSelected(e.target.value)}>
                  <option value="dateAdded">Recently Added</option>
                  <option value="avgRating">Top Rated</option>
                  <option value="releaseYear">Release Year</option>
                  <option value="title">Titles A-Z</option>
                </Select>
              </Sort>
            </SortFlex>
          </Flex>
        </FlexHeader>
      </TitleContainer>
      <Main data-testid="main">
        {isSignedIn && (
          <AddMovie
            handleAddMovie={(title: string, year: string) =>
              addMovie(title, year, currUser)
            }
          />
        )}

        {isLoading && (
          <div style={{ padding: "50px 0 0 50px" }}>
            <SyncLoader size={30} color={"darkKhaki"} />
          </div>
        )}

        {!isLoading && mainData.length === 0 && (
          <div style={{ fontStyle: "italic" }}>No movies found!</div>
        )}

        {!isLoading &&
          mainData.length > 0 &&
          mainData.map((movie) => {
            return (
              <Movie
                key={movie.id}
                {...movie}
                currUser={currUser}
                handleDeleteMovie={() => deleteMovie(movie.id as string)}
                handleAddToWatchList={() => addTitleToWatchList(movie.title)}
                isSignedIn={isSignedIn}
              />
            );
          })}
        <ScrollArrow />
      </Main>
    </div>
  );
};

export default App;
