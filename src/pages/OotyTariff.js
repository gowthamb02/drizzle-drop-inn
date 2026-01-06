import React, { useRef } from "react";
import TariffCard from "../components/TariffCard";
import EnquiryForm from "../components/EnquiryForm";
import "./TariffDetail.css";

const OotyTariff = () => {
  const formRef = useRef(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const tariffs = [
    {
      roomType: "Garden View Room",
      priceRange: "From ₹4,500 – ₹6,000 + taxes (per night)",
      features: [
        "Queen bed with garden-facing window",
        "Warm wooden accents",
        "Complimentary Wi‑Fi",
        "In-room tea & coffee setup"
      ]
    },
    {
      roomType: "Valley Deluxe",
      priceRange: "From ₹6,500 – ₹8,500 + taxes (per night)",
      features: [
        "Higher floor with valley views",
        "Balcony seating (select rooms)",
        "Enhanced bedding & throws",
        "Evening turn-down on request"
      ]
    },
    {
      roomType: "Drizzle Suite",
      priceRange: "From ₹9,000 – ₹12,000 + taxes (per night)",
      features: [
        "Spacious living & bedroom",
        "Reading chair with hillside frame",
        "Complimentary welcome amenities",
        "Late checkout subject to availability"
      ]
    }
  ];

  return (
    <main className="page-container">
      <header className="tariff-detail-header">
        <h1 className="section-heading">Ooty – Room & Tariff</h1>
        <p className="section-subtitle">
          Tariff ranges below are intended as guidance. Connect with us for
          seasonal offers and extended stay benefits.
        </p>
      </header>
      <section className="grid grid-3 tariff-grid">
        {tariffs.map((item) => (
          <TariffCard
            key={item.roomType}
            roomType={item.roomType}
            priceRange={item.priceRange}
            features={item.features}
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

export default OotyTariff;
