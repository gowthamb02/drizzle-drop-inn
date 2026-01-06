import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EnquiryForm.css";

const initialState = {
  name: "",
  email: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "",
  message: ""
};

const EnquiryForm = ({ locationLabel }) => {
  const [values, setValues] = useState(initialState);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setValues(initialState);
    navigate("/enquiry-success", {
      state: { location: locationLabel }
    });
  };

  return (
    <section className="enquiry-section">
      <h2 className="section-heading">Enquire for {locationLabel}</h2>
      <p className="section-subtitle">
        Share your travel dates and preferences. Our team will respond with a
        tailored quote and availability.
      </p>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <input
          type="hidden"
          name="location"
          value={locationLabel}
          readOnly
        />
        <div className="enquiry-grid">
          <div className="enquiry-field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>
          <div className="enquiry-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </div>
        </div>
        <div className="enquiry-grid">
          <div className="enquiry-field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              required
              placeholder="+91 ..."
            />
          </div>
          <div className="enquiry-field">
            <label htmlFor="guests">No. of Guests</label>
            <input
              id="guests"
              name="guests"
              value={values.guests}
              onChange={handleChange}
              required
              placeholder="2 adults, 1 child"
            />
          </div>
        </div>
        <div className="enquiry-grid">
          <div className="enquiry-field">
            <label htmlFor="checkIn">Check-in</label>
            <input
              id="checkIn"
              type="date"
              name="checkIn"
              value={values.checkIn}
              onChange={handleChange}
              required
            />
          </div>
          <div className="enquiry-field">
            <label htmlFor="checkOut">Check-out</label>
            <input
              id="checkOut"
              type="date"
              name="checkOut"
              value={values.checkOut}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="enquiry-field">
          <label htmlFor="message">Additional Details</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange}
            placeholder="Special requests, preferred room type, arrival time, etc."
          />
        </div>
        <div className="enquiry-actions">
          <button type="submit" className="primary-btn">
            Submit Enquiry
          </button>
          <span className="enquiry-note">
            By submitting, you agree to be contacted by DRIZZLE for enquiry
            assistance only. No payment will be processed.
          </span>
        </div>
      </form>
    </section>
  );
};

export default EnquiryForm;
