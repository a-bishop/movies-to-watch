import styled from "styled-components";

export const Title = styled.h4`
  margin-top: 0;
  margin-bottom: 0.8em;
`;

export const ResetText = styled.div`
  margin-bottom: 10px;
  font-size: 0.8rem;
  text-decoration: underline;
  cursor: pointer;
`;

export const Submit = styled.button`
  border: 1px solid black;
  border-radius: 5px;
  background: papayawhip;
  padding: 8px;
  font-size: 1em;
  font-weight: bold;
  margin-top: 1.7em;
`;

export const TextInput = styled.input`
  height: 18px;
  width: 100%;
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

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  border: 2px solid black;
  padding: 2em 2em 0 2em;
  margin: 0 0 1em 1em;
  background: darkkhaki;
`;
