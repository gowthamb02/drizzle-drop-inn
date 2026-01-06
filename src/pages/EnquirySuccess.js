import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./EnquirySuccess.css";

const EnquirySuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hotelLocation = location.state?.location || "DRIZZLE";

  return (
    <main className="page-container success-root">
      <section className="success-card">
        <div className="success-icon">✓</div>
        <h1>Enquiry submitted</h1>
        <p>
          Thank you for reaching out to {hotelLocation}. Our reservations team will
          review your request and respond with availability and a detailed quote
          shortly.
        </p>
        <div className="success-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
          <button
            type="button"
            className="success-secondary-btn"
            onClick={() => navigate(-1)}
          >
            Go to previous page
          </button>
        </div>
      </section>
    </main>
  );
};

export default EnquirySuccess;
