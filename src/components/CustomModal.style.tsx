import styled from "styled-components";

export const ModalStyle = styled.div`
  height: 90%;
  background-color: white;
  overflow-y: auto;
  width: 100%;
`;

export const ModalWrapper = styled.div<{ isMobile: boolean }>`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) !important;
  overflow-y: auto;
  width: 30%;
  min-width: 400px;
  background-color: white;
  padding: 2em;
  z-index: 2;
  ${({ isMobile }) => isMobile && `height: 85vh`}
`;

export const ModalFullScreenContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 10000vh;
  font-family: "Futura";
  background-color: rgba(220, 220, 220, 0.5);
  z-index: 1;
`;

export const Dismiss = styled.span`
  margin-right: 1rem;
  cursor: pointer;
  font-weight: bold;
  font-size: 1.5em;
  opacity: 0.6;
`;
