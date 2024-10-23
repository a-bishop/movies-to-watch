import styled from "styled-components";

export const Title = styled.h4`
  margin-top: 0;
  margin-bottom: 0.8em;
`;

export const SignInText = styled.div`
  margin-right: 0.5rem;
  text-decoration: underline;
  cursor: pointer;
`;

export const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  border: 2px solid black;
  padding: 2rem;
  margin: 1rem 1rem 2rem 1rem;
  background: lavender;
`;

export const Submit = styled.button`
  border: 1px solid black;
  border-radius: 5px;
  width: 40%;
  background: cornflowerBlue;
  padding: 8px;
  font-size: 1rem;
  font-weight: bold;
  margin-top: 1.7em;
`;

export const TextInput = styled.input`
  height: 35px;
  padding: 0.5rem;
  border: 1px solid black;
  font-family: Futura;
  font-weight: bold;
  margin-top: 10px;
`;

export const ErrorField = styled.p`
  margin: 0;
  color: red;
`;
