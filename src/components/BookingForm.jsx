import React, { useState } from "react";

const BookingForm = ({ onConfirm }) => {
  const [formData, setFormData] = useState({ name: "", date: "", time: "", guests: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.date) newErrors.date = "Please select a date.";
    if (!formData.time) newErrors.time = "Please select a time.";
    if (!formData.guests || formData.guests < 1) newErrors.guests = "Guests must be at least 1.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Booking confirmed!");
      onConfirm();
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <main style={{ padding: "1rem" }}>
      <h2>Reserve a Table</h2>
      <form
        onSubmit={handleSubmit}
        aria-label="Table Booking Form"
        style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "400px" }}
      >
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" aria-required="true" value={formData.name} onChange={handleChange} />
        {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}

        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" aria-required="true" value={formData.date} onChange={handleChange} />
        {errors.date && <span style={{ color: "red" }}>{errors.date}</span>}

        <label htmlFor="time">Time</label>
        <input id="time" name="time" type="time" aria-required="true" value={formData.time} onChange={handleChange} />
        {errors.time && <span style={{ color: "red" }}>{errors.time}</span>}

        <label htmlFor="guests">Number of Guests</label>
        <input id="guests" name="guests" type="number" min="1" max="10" aria-required="true" value={formData.guests} onChange={handleChange} />
        {errors.guests && <span style={{ color: "red" }}>{errors.guests}</span>}

        <button type="submit" style={{ backgroundColor: "#F4CE14", border: "none", padding: "0.75rem", fontWeight: "bold", borderRadius: "8px" }}>
          Book Table
        </button>
      </form>
    </main>
  );
};

export default BookingForm;