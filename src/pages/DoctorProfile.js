import React, { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";
import AppointmentForm from "../components/AppointmentForm";
import styled from "styled-components";

const Container = styled.div`
  padding: 40px;
  max-width: 600px;
  margin: auto;
`;

const ProfileImage = styled.img`
  width: 200px;
  border-radius: 8px;
`;

const DoctorProfile = () => {
  const { id } = useParams();
  const { doctors } = useContext(DoctorContext);
  const doctor = doctors.find((d) => d.id === parseInt(id));
  const [showForm, setShowForm] = useState(false);

  if (!doctor) return <p>Doctor not found.</p>;

  return (
    <Container>
      <Link to="/">← Back</Link>
      <h2>{doctor.name}</h2>
      <ProfileImage src={doctor.image} alt={doctor.name} />
      <p><b>Specialization:</b> {doctor.specialization}</p>
      <p><b>Details:</b> {doctor.details}</p>
      <p>
        <b>Status:</b>{" "}
        <span style={{ color: doctor.available ? "green" : "red" }}>
          {doctor.available ? "Available" : "Unavailable"}
        </span>
      </p>

      {doctor.available && !showForm && (
        <button onClick={() => setShowForm(true)}>Book Appointment</button>
      )}

      {showForm && <AppointmentForm doctorName={doctor.name} />}
    </Container>
  );
};

export default DoctorProfile;
