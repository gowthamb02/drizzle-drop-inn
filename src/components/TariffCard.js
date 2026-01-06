import React from "react";
import "./TariffCard.css";

const TariffCard = ({ roomType, features, priceRange, onEnquire }) => {
  return (
    <article className="tariff-card">
      <header className="tariff-header">
        <h3>{roomType}</h3>
        <p>{priceRange}</p>
      </header>
      <ul className="tariff-features">
        {features.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button type="button" className="primary-btn" onClick={onEnquire}>
        Enquire Now
      </button>
    </article>
  );
};

export default TariffCard;
