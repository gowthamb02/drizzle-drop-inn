import React from "react";
import "./AmenityCard.css";

const AmenityCard = ({ title, description, icon }) => {
  return (
    <article className="amenity-card">
      <div className="amenity-icon">{icon}</div>
      <div>
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </article>
  );
};

export default AmenityCard;
