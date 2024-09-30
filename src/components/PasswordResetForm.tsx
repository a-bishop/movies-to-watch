import React, { useState } from "react";
import ToggleContent from "./ToggleContent";
import CustomModal from "./CustomModal";
import { Title } from "./App.style";
import { ResetText } from "./PasswordResetForm.style";
import { Form, TextInput, Submit } from "./SignInForm.style";

interface Props {
  shouldDismissModal: boolean;
  passwordReset: (email: string) => void;
}

const PasswordReset = ({ shouldDismissModal, passwordReset }: Props) => {
  const [email, setEmail] = useState("");

  return (
    <ToggleContent
      toggle={(show) => (
        <ResetText onClick={show}>Forgot Your Password?</ResetText>
      )}
      content={(hide) => (
        <CustomModal
          override={shouldDismissModal}
          hide={hide}
          modalDismissedCallback={() => console.log("done")}
        >
          <div>
            <Form className="Form">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <Title>Password Reset</Title>
              </div>
              <div style={{ marginTop: "10px" }}>
                <label htmlFor="email">Email:</label>
                <TextInput
                  type="email"
                  id="email"
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  value={email}
                />
              </div>
              <Submit
                className="Submit"
                onClick={(e) => {
                  e.preventDefault();
                  passwordReset(email);
                }}
                type="submit"
              >
                Send Reset Email
              </Submit>
            </Form>
          </div>
        </CustomModal>
      )}
    />
  );
};

export default PasswordReset;
