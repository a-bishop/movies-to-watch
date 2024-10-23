import styled from "styled-components";

export const Title = styled.h3`
  margin: 0;
`;

export const Button = styled.button`
  border: 1px solid black;
  border-radius: 5px;
  margin-bottom: 10px;
  margin-right: 5px;
  padding: 8px;
  font-size: 0.8em;
  font-family: Futura;
`;

export const DeleteButton = styled(Button)`
  background: rgba(255, 228, 225, 0.7);
  margin-right: 10px;
`;

export const AddToWatchList = styled(Button)`
  background: rgba(179, 197, 192, 0.7);
`;

export const PosterContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  position: relative;
  flex-basis: 1 1 45%;
  margin: 0 10px 0 10px;
  &:hover,
  &:focus,
  &:active {
    .overlay {
      opacity: 1;
    }
    .poster {
      filter: brightness(70%);
    }
  }
`;

export const Poster = styled.img`
  display: block;
  transition: 0.5s ease;
`;

export const Overlay = styled.div`
  position: absolute;
  top: 100px;
  background: rgba(0, 0, 0, 0.5); /* Black see-through */
  width: 100%;
  transition: 0.5s ease;
  opacity: 0;
  color: white;
  font-size: 16px;
  padding: 20px;
  text-align: center;
`;

export const WatchTrailerText = styled.p`
  text-decoration: underline;
`;

export const YouTubeLink = styled.a`
  text-decoration: none;
  color: black;
`;

export const Ellipses = styled.button`
  cursor: pointer;
  border: 1px solid black;
  border-radius: 5px;
  padding: 1px 5px 1px 5px;
  background-color: inherit;
  margin-left: 5px;
`;
