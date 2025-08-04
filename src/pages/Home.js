import React, { useContext, useState } from "react";
import styled from "styled-components";
import { DoctorContext } from "../context/DoctorContext";
import DoctorCard from "../components/DoctorCard";

const Container = styled.div`
  padding: 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 24px;
`;

const SearchInput = styled.input`
  padding: 10px;
  width: 100%;
  max-width: 400px;
  margin-bottom: 20px;
  font-size: 1rem;
`;

const Home = () => {
  const { doctors } = useContext(DoctorContext);
  const [search, setSearch] = useState("");

  const filtered = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container>
      <h1>Find a Doctor</h1>
      <SearchInput
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Grid>
        {filtered.map(doc => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </Grid>
    </Container>
  );
};

export default Home;
