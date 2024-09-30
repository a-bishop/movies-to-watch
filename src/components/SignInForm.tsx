import React, { useState } from "react";
import ToggleContent from "./ToggleContent";
import CustomModal from "./CustomModal";
import PasswordResetForm from "./PasswordResetForm";
import { Title } from "./App.style";
import {
  SignInText,
  Form,
  TextInput,
  Submit,
  ErrorField,
} from "./SignInForm.style";

interface Props {
  modalDismiss: boolean;
  passwordReset: (email: string) => void;
  handleSignIn: (email: string, password: string) => void;
}

const SignIn = ({ modalDismiss, passwordReset, handleSignIn }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <ToggleContent
      toggle={(show) => <SignInText onClick={show}>Sign In</SignInText>}
      content={(hide) => (
        <CustomModal
          override={modalDismiss}
          hide={hide}
          modalDismissedCallback={() => console.log("done")}
        >
          <div>
            <Form className="Form">
              <PasswordResetForm
                shouldDismissModal={modalDismiss}
                passwordReset={passwordReset}
              />
              <Title>Sign in to edit</Title>
              <label htmlFor="email">Email:</label>
              <TextInput
                type="email"
                id="email"
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                value={email}
              />
              <div style={{ marginTop: "10px" }}>
                <label htmlFor="password">Password:</label>
              </div>
              <TextInput
                type="password"
                id="password"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                value={password}
              />
              <Submit
                className="Submit"
                onClick={(e) => {
                  e.preventDefault();
                  handleSignIn(email, password);
                }}
                type="submit"
              >
                Sign In
              </Submit>
            </Form>
          </div>
        </CustomModal>
      )}
    />
  );
};

export default SignIn;
