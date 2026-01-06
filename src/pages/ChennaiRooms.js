import React, { useRef } from "react";
import RoomCard from "../components/RoomCard";
import EnquiryForm from "../components/EnquiryForm";
import { chennaiRoomImages } from "../assets/imageData";
import "./Rooms.css";

const ChennaiRooms = () => {
  const formRef = useRef(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const rooms = [
    {
      name: "Standard Room",
      description:
        "A bright, well-edited space with a plush bed, compact work desk and efficient storage.",
      maxGuests: 2,
      image: chennaiRoomImages[0],
      facilities: [
        "Queen / twin bedding with premium linen",
        "Work desk with ergonomic chair",
        "Complimentary Wi‑Fi & smart TV"
      ]
    },
    {
      name: "Deluxe Room",
      description:
        "Spacious layout with an enhanced seating corner, larger wardrobe and city-view windows.",
      maxGuests: 3,
      image: chennaiRoomImages[1],
      facilities: [
        "City-view windows with blackout blinds",
        "Soft lounge chair & side table",
        "Upgraded bath amenities & larger wardrobe"
      ]
    },
    {
      name: "Suite",
      description:
        "A separated living area, extended sofa seating and a bedroom that feels like your own.",
      maxGuests: 4,
      image: chennaiRoomImages[2],
      facilities: [
        "Separate living and sleeping zones",
        "Extended sofa seating & large smart TV",
        "Evening turndown and welcome amenities"
      ]
    }
  ];

  return (
    <main className="page-container">
      <header className="rooms-header">
        <h1 className="section-heading">Rooms at DRIZZLE Chennai</h1>
        <p className="section-subtitle">
          Soft neutrals, clean lines and business-ready details, minutes away
          from Chennai&apos;s IT corridor.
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
        <EnquiryForm locationLabel="Chennai" />
      </div>
    </main>
  );
};

export default ChennaiRooms;
