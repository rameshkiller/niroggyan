// DoctorCard.styles.js
import styled from "styled-components";

export const Card = styled.div`
  border: 1px solid #eee;
  padding: 16px;
  border-radius: 8px;
  text-align: center;
`;

export const Image = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 50%;
`;

export const Name = styled.h3`
  margin: 12px 0 4px;
`;

export const Specialization = styled.p`
  font-style: italic;
  color: #666;
`;

export const Availability = styled.p`
  color: ${(props) => (props.available ? "green" : "red")};
  font-weight: bold;
`;
