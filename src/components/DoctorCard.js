// DoctorCard.js
import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  Image,
  Name,
  Specialization,
  Availability,
} from "./DoctorCard.styles";

const DoctorCard = ({ doctor }) => {
  return (
    <Card>
      <Image src={doctor.image} alt={doctor.name} />
      <Name>{doctor.name}</Name>
      <Specialization>{doctor.specialization}</Specialization>
      <Availability available={doctor.available}>
        {doctor.available ? "Available" : "Unavailable"}
      </Availability>
      <Link to={`/doctor/${doctor.id}`}>View Profile</Link>
    </Card>
  );
};

export default DoctorCard;
