import React from "react";
import ReactDOM from "react-dom";
import { useMediaQuery } from "react-responsive";
import ClickOutsideDismiss from "./ClickOutsideDismiss";
import {
  ModalFullScreenContainer,
  ModalWrapper,
  Dismiss,
  ModalStyle,
} from "./CustomModal.style";

interface Props {
  children: React.ReactNode;
  hide: () => void;
  modalDismissedCallback: () => void;
  override: boolean;
}

const CustomModal = ({
  children,
  hide,
  modalDismissedCallback,
  override,
}: Props) => {
  const isMobile = useMediaQuery({ maxHeight: 800 });
  const root = document.getElementById("modal-root");

  return root
    ? ReactDOM.createPortal(
        <ClickOutsideDismiss
          dismiss={hide}
          modalDismissedCallback={modalDismissedCallback}
          override={override}
        >
          <ModalFullScreenContainer className="modalContainer">
            <ModalWrapper isMobile={isMobile}>
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "flex-end",
                  marginBottom: "10px",
                }}
              >
                <Dismiss className="dismissButton">X</Dismiss>
              </div>
              <ModalStyle>{children}</ModalStyle>
            </ModalWrapper>
          </ModalFullScreenContainer>
        </ClickOutsideDismiss>,
        root
      )
    : null;
};
export default CustomModal;
