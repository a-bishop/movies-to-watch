import React, { useState } from "react";
import styled from "styled-components";

const Submit = styled.input`
  border: 1px solid black;
  border-radius: 5px;
  background: cornflowerBlue;
  padding: 8px;
  font-size: 1em;
  font-family: Futura;
  font-weight: bold;
  width: 100px;
`;

const TextInput = styled.input`
  margin-left: 1rem;
  height: 35px;
  padding: 0.5rem;
  border: 1px solid black;
  font-family: Futura;
  font-weight: bold;
`;

const Form = styled.form`
  border: 1px solid black;
  padding: 1rem;
  background: lavender;
  max-width: 400px;
  display: grid;
  grid-gap: 10px;
`;

const Error = styled.p`
  margin: 1rem;
  color: red;
`;

const FlexChild = styled.div`
  display: grid;
  grid-template-columns: 40% 60%;
`;

const Label = styled.label`
  /* width: 600px; */
`;

interface Props {
  handleAddMovie: (title: string, year: string) => void;
}

const AddMovie = ({ handleAddMovie }: Props) => {
  const [movie, setMovie] = useState("");
  const [year, setYear] = useState("");

  function handleSetMovie(e: any) {
    setMovie(e.target.value);
  }

  function handleSetYear(e: any) {
    setYear(e.target.value);
  }

  function handleSubmit(e: any) {
    e.preventDefault();
    handleAddMovie(movie.toLowerCase(), year);
  }

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <FlexChild>
          <Label htmlFor="addMovie">Add Movie:</Label>
          <TextInput
            type="text"
            id="addMovie"
            onChange={handleSetMovie}
            value={movie}
          />
        </FlexChild>
        <FlexChild>
          <Label htmlFor="year">Year (optional):</Label>
          <TextInput
            type="text"
            id="year"
            onChange={handleSetYear}
            value={year}
          />
        </FlexChild>
        <FlexChild>
          <Submit type="submit" value="Submit" />
        </FlexChild>
      </Form>
    </>
  );
};

export default AddMovie;
