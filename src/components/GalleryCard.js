import React from "react";
import "./GalleryCard.css";

const GalleryCard = ({ title, subtitle, image, onClick }) => {
  return (
    <button type="button" className="gallery-card" onClick={onClick}>
      <div className="gallery-card-image">
        <img src={image} alt={title} />
        <div className="gallery-card-overlay" />
      </div>
      <div className="gallery-card-body">
        <h3>{title}</h3>
        <p>{subtitle}</p>
        <span className="gallery-card-cta">View collection</span>
      </div>
    </button>
  );
};

export default GalleryCard;
