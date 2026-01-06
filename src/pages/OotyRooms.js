import React, { useRef } from "react";
import RoomCard from "../components/RoomCard";
import EnquiryForm from "../components/EnquiryForm";
import { ootyRoomImages } from "../assets/imageData";
import "./Rooms.css";

const OotyRooms = () => {
  const formRef = useRef(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const rooms = [
    {
      name: "Garden View Room",
      description:
        "Ground-level rooms with tranquil garden views and a calming, earthy palette.",
      maxGuests: 2,
      image: ootyRoomImages[0],
      facilities: [
        "Garden-facing sit-out / window seating",
        "Warm wooden accents & soft throws",
        "Evening fire camp access nearby"
      ]
    },
    {
      name: "Valley Deluxe",
      description:
        "Higher floors with panoramic hillside views, extended balcony seating and soft throws.",
      maxGuests: 3,
      image: ootyRoomImages[1],
      facilities: [
        "Private balcony with valley views",
        "Layered duvets for cooler nights",
        "Curated fire camp experience"
      ]
    },
    {
      name: "Drizzle Suite",
      description:
        "A spacious suite with a lounge corner, reading chair and generous windows framing the mist.",
      maxGuests: 4,
      image: ootyRoomImages[2],
      facilities: [
        "Separate lounge with reading chair",
        "Panoramic hillside windows",
        "Exclusive fire camp & stargazing access"
      ]
    }
  ];

  return (
    <main className="page-container">
      <header className="rooms-header">
        <h1 className="section-heading">Rooms at DRIZZLE Ooty</h1>
        <p className="section-subtitle">
          Soft, warm interiors that echo the hillside outside. Ideal for slow
          weekends and longer retreats.
        </p>
      </header>
      <section className="grid grid-3 rooms-grid">
        {rooms.map((room) => (
          <RoomCard
            key={room.name}
            {...room}
            onEnquire={scrollToForm}
          />
        ))}
      </section>
      <div ref={formRef}>
        <EnquiryForm locationLabel="Ooty" />
      </div>
    </main>
  );
};

export default OotyRooms;
