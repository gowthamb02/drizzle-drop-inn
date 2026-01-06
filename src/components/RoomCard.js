import React from "react";
import "./RoomCard.css";

const RoomCard = ({
  name,
  description,
  maxGuests,
  image,
  facilities = [],
  onEnquire
}) => {
  return (
    <article className="room-card">
      <div className="room-image-wrap">
        <img src={image} alt={name} />
        <span className="room-chip">Max {maxGuests} guests</span>
      </div>
      <div className="room-body">
        <h3>{name}</h3>
        <p>{description}</p>
        {facilities.length > 0 && (
          <div className="room-facilities">
            <span className="room-facilities-label">Key comforts</span>
            <ul>
              {facilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="room-cta">
          <button type="button" className="primary-btn" onClick={onEnquire}>
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
