import React, { useState } from "react";
import styled from "styled-components";

const Form = styled.form`
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Input = styled.input`
  padding: 10px;
  font-size: 1rem;
`;

const Button = styled.button`
  padding: 12px;
  background-color: #0077cc;
  color: white;
  border: none;
  border-radius: 4px;
`;

const Confirmation = styled.p`
  color: green;
  font-weight: bold;
`;

const AppointmentForm = ({ doctorName }) => {
  const [form, setForm] = useState({ name: "", email: "", datetime: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return submitted ? (
    <Confirmation>Appointment confirmed with {doctorName}!</Confirmation>
  ) : (
    <Form onSubmit={handleSubmit}>
      <Input
        name="name"
        placeholder="Your Name"
        onChange={handleChange}
        required
      />
      <Input
        name="email"
        type="email"
        placeholder="Email"
        onChange={handleChange}
        required
      />
      <Input
        name="datetime"
        type="datetime-local"
        onChange={handleChange}
        required
      />
      <Button type="submit">Confirm Appointment</Button>
    </Form>
  );
};

export default AppointmentForm;
