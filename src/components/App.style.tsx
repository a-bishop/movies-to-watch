import styled, { css, keyframes } from "styled-components";

export const Main = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`;

export const Title = styled.h2`
  margin: 0 1rem 0 0;
`;

export const Sort = styled.div`
  margin-top: 10px;
  margin-bottom: 10px;
  padding-top: 0;
  width: 300px;
  display: flex;
  align-items: center;

  @media (max-width: 700px) {
    width: 100%;
  }
`;

export const Select = styled.select`
  height: 35px;
  background: lightGray;
  background-image: none;
  padding: 5px 10px 5px 10px;
  font-family: Futura;
  font-size: 1em;
  cursor: pointer;
  border: 1px solid black;
  border-radius: 5px;
  flex-grow: 2;
`;

export const SignOut = styled.button`
  flex: 1;
  border: 1px solid black;
  border-radius: 5px;
  background: mistyRose;
  padding: 8px;
  width: 90px;
  font-size: 0.8em;
  font-family: Futura;
`;

export const SignInSignUpWrapper = styled.div`
  display: flex;
`;

export const SelectMenuTitle = styled.h4`
  width: 90px;
  margin: 0;
  @media only screen and (min-width: 700px) {
    margin: 0 0 0 1em;
  }
`;

export const rotateLeft = keyframes`
  from {
    transform: rotate(45deg);
  }
  to {
    transform: rotate(135deg);
  }
`;

export const DownArrow = styled.i<{
  animate: boolean;
}>`
  border: solid black;
  border-width: 0 3px 3px 0;
  display: inline-block;
  padding: 3px;
  transform: rotate(45deg);
  ${({ animate }) => {
    if (animate)
      return css`
        animation: ${rotateLeft} 0.25s linear;
        animation-fill-mode: forwards;
      `;
  }}
`;

export const WatchListContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const MessageContainer = styled.div<{
  type?: "error" | "warn" | "alert";
}>`
  position: fixed;
  left: 50%;
  transform: translate(-50%, 0);
  border-radius: 5px;
  z-index: 3;
  ${({ type }) => {
    let color = "rgba(201, 226, 222, 0.9)";
    if (!type) return;
    else {
      switch (type) {
        case "error":
          color = "rgba(255, 218, 224, 0.7)";
          break;
        case "warn":
          color = "rgba(229,229,116,0.7)";
          break;
        case "alert":
        default:
          break;
      }
      return css`
        padding: 10px;
        background-color: ${color};
      `;
    }
  }}
  @media only screen and (max-width: 700px) {
    width: 80%;
  }
`;

export const NoWatchListMsg = styled.h4`
  padding: 0 2em 1em 2em;
  height: 100px;
`;

export const Flex = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const SortFlex = styled(Flex)`
  justify-content: flex-end;
  flex: 1.5;
`;

export const FlexHeader = styled(Flex)`
  width: 100%;
  margin: 0 0 0.5rem 0;
`;

export const Search = styled.input`
  flex: 1;
  padding-left: 0.5em;
  font-family: Futura;
  border: 1px solid grey;
  border-radius: 8px;
  height: 2.5rem;
  margin: 0 0 0 10px;
  @media only screen and (min-width: 700px) {
    max-width: 600px;
    margin: 0 5px 0 5px;
  }
`;

export const WelcomeMsg = styled.span`
  font-weight: "normal";
  white-space: "nowrap";
  margin-right: 10px;
`;
