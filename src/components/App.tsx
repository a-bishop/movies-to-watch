import React, { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";
import * as config from "../config";
import { getApps, getApp, initializeApp, FirebaseApp } from "@firebase/app";
import { getFirestore } from "@firebase/firestore";
import { getAuth } from "@firebase/auth";
import Movie from "./Movie";
import AddMovie from "./AddMovie";
import { testUserData, testMovieData } from "../test/test-data";
import { capitalize, toSearchString, regEx } from "../helpers";
import { IMovie } from "../models/IMovie";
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
import MyModal from "./MyModal";
import ScrollArrow from "./ScrollArrow";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
import ToggleContent from "./ToggleContent";
import { useMovieData } from "../hooks/useMovieData";
import { useUserData } from "../hooks/useUserData";
import { Toast } from "../models/Toast";
import { useToast } from "../hooks/useToast";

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
  const { movies, movieTitles, addMovie, deleteMovie } = useMovieData(
    db,
    sortSelected,
    handleSetToast
  );

  const { isSignedIn, currUser, users, watchList, addTitleToWatchList } =
    useUserData(db, auth, handleSetToast);

  const isLoading = movies === null || users === null;

  useEffect(() => {
    shouldDismissModal && setShouldDismissModal(false);
  }, [shouldDismissModal]);

  async function handleRemoveFromWatchList(title: string) {
    const watchListCopy = [...watchList];
    const movies = watchListCopy.filter((movie) => movie !== title);
    setWatchList(movies);
  }

  async function handleSignUp(name: string, email: string, password: string) {
    let userNameExists = false;
    if (name.length < 3) {
      setSignUpError(`Your name needs to be at least three letters`);
      return;
    }
    await db
      .collection("users")
      .where("displayName", "==", name)
      .limit(1)
      .get()
      .then(function (snap) {
        snap.forEach((doc) => {
          if (doc.exists) {
            userNameExists = true;
            setSignUpError(
              `Please add your last initial to your name. A user with your name already exists!`
            );
          }
        });
      })
      .catch(function (error) {
        console.log("Error getting document:", error);
      });
    if (userNameExists) return;
    await firebase
      .auth()
      .createUserWithEmailAndPassword(email, password)
      .catch(function (error) {
        setSignUpError(`There was an error signing up: ${error}`);
      });
    const user = auth.currentUser;
    if (user) {
      user
        .updateProfile({
          displayName: name,
        })
        .then(function () {
          console.log("success");
        });
      user
        .sendEmailVerification()
        .then(function () {
          handleSetActionMessage(
            "Welcome! We've sent you an email confirmation!",
            "alert",
            5000
          );
          setShouldDismissModal(true);
        })
        .catch(function (error) {
          setSignUpError(`There was an error signing up: ${error}`);
        });
    }

    handleSignOut();
  }

  function handleSendPasswordReset(email: string) {
    auth
      .sendPasswordResetEmail(email)
      .then(function () {
        handleSetActionMessage(
          "We've sent you a password reset email",
          "alert",
          5000
        );
        setShouldDismissModal(true);
      })
      .catch(function (error) {
        setPasswordResetError(`There was an error sending the email: ${error}`);
      });
  }

  async function handleSignIn(email: string, password: string) {
    await firebase
      .auth()
      .signInWithEmailAndPassword(email, password)
      .catch(function (error) {
        console.log(error);
        setSignInError("There was an error with these credentials");
      });
    const user = auth.currentUser;
    if (user && user.emailVerified) {
      // close the sign in modal
      setShouldDismissModal(true);
      setCurrUser(user?.displayName ?? "Guest");
    } else if (user && !user.emailVerified) {
      setSignInError("You need to confirm your email before you can sign in");
    }
  }

  async function handleSignOut() {
    await firebase
      .auth()
      .signOut()
      .then(function () {
        console.log("signed out");
      })
      .catch(function (error) {
        console.log("Error with sign out", error);
      });
    setCurrUser("Guest");
  }

  const mainData = isLoading
    ? []
    : movies?.filter(
        (movie) =>
          regEx(searchTerm).test(movie.title) &&
          (filterSelected === "" || movie.creator === filterSelected)
      );

  let modalContent: any = (
    <NoWatchListMsg>
      You have not yet added any movies to your watchlist.
    </NoWatchListMsg>
  );
  if (watchList.length) {
    const watchListData = movies?.filter((movie) =>
      watchList.includes(movie.title)
    );
    modalContent = watchListData?.map((movie) => (
      <Movie
        key={movie.id}
        {...movie}
        currUser={currUser}
        handleDeleteMovie={() => deleteMovie(movie.id as string)}
        handleRemoveFromWatchList={() => handleRemoveFromWatchList(movie.title)}
        isSignedIn={isSignedIn}
        isModal={true}
      ></Movie>
    ));
  }

  return (
    <div className="App">
      {toast && (
        <MessageContainer type={toast.type ?? "alert"}>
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
                passwordResetError={passwordResetError}
                handleSignInCallback={handleSignIn}
                signInError={signInError}
                modalDismiss={shouldDismissModal}
              />
              or
              <SignUpForm
                modalDismiss={shouldDismissModal}
                handleSignUpCallback={handleSignUp}
                signUpError={signUpError}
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
              <MyModal
                modalDismissedCallback={() => setShouldArrowAnimate(false)}
                hide={hide}
                override={shouldDismissModal}
              >
                <ModalContainer>{modalContent}</ModalContainer>
              </MyModal>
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
