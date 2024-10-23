import React, { useState } from "react";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import ToggleContent from "./ToggleContent";
import CustomModal from "./CustomModal";

import { Title } from "./App.style";
import { SignUpText, Icon, TextInput, Form, Submit } from "./SignUpForm.style";
import { GUEST_USER } from "../utils/constants";

interface Props {
  modalDismiss: boolean;
  handleSignUp: (name: string, email: string, password: string) => void;
}

const SignUp = ({ modalDismiss, handleSignUp }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");

  const invalid =
    name.length <= 3 ||
    name === GUEST_USER ||
    password.length <= 3 ||
    !email.match(/^[^@\s]+@[^@\s.]+.[^@.\s]+$/);

  return (
    <ToggleContent
      toggle={(show) => <SignUpText onClick={show}>Sign Up</SignUpText>}
      content={(hide) => (
        <CustomModal
          override={modalDismiss}
          hide={hide}
          modalDismissedCallback={() => console.log("done")}
        >
          <div>
            <Form className="Form">
              <Title>Sign up</Title>
              <label htmlFor="email">First Name:</label>
              <TextInput
                invalid={name.length <= 3}
                type="name"
                id="name"
                onChange={(e) => {
                  setName(e.target.value);
                }}
                value={name}
              />
              <div style={{ marginTop: "10px" }}>
                <label htmlFor="email">Email:</label>
              </div>
              <TextInput
                invalid={!email.match(/^[^@\s]+@[^@\s.]+.[^@.\s]+$/)}
                type="email"
                id="email"
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                value={email}
              />
              <div style={{ marginTop: "10px" }}>
                <label htmlFor="password">Choose a Password:</label>
              </div>
              <TextInput
                invalid={password.length <= 3}
                id="password"
                type={showPassword ? "text" : "password"}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                value={password}
              />
              <div style={{ position: "relative" }}>
                <Icon
                  onClick={() => setShowPassword((bool) => !bool)}
                  icon={showPassword ? faEye : faEyeSlash}
                />
              </div>
              <Submit
                className="Submit"
                onClick={(e) => {
                  e.preventDefault();
                  if (!invalid) {
                    handleSignUp(name, email, password);
                  }
                }}
                type="submit"
                disabled={invalid}
              >
                Sign Up!
              </Submit>
            </Form>
          </div>
        </CustomModal>
      )}
    />
  );
};

export default SignUp;
