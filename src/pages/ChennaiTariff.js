import React, { useRef } from "react";
import TariffCard from "../components/TariffCard";
import EnquiryForm from "../components/EnquiryForm";
import "./TariffDetail.css";

const ChennaiTariff = () => {
  const formRef = useRef(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const tariffs = [
    {
      roomType: "Standard Room",
      priceRange: "From ₹4,000 – ₹5,500 + taxes (per night)",
      features: [
        "Queen bed or twin beds",
        "Compact work desk with ergonomic chair",
        "Complimentary Wi‑Fi",
        "In-room tea & coffee setup"
      ]
    },
    {
      roomType: "Deluxe Room",
      priceRange: "From ₹5,500 – ₹7,200 + taxes (per night)",
      features: [
        "Larger room with seating corner",
        "Enhanced wardrobe & storage",
        "City view windows",
        "Daily bottled water, upgraded amenities"
      ]
    },
    {
      roomType: "Suite",
      priceRange: "From ₹8,500 – ₹11,000 + taxes (per night)",
      features: [
        "Separate living and sleeping zones",
        "Extended sofa seating & large TV",
        "Complimentary evening turndown",
        "Enhanced welcome amenities"
      ]
    }
  ];

  return (
    <main className="page-container">
      <header className="tariff-detail-header">
        <h1 className="section-heading">Chennai – Room & Tariff</h1>
        <p className="section-subtitle">
          Tariff bands are indicative and may vary by date, occupancy and length
          of stay. Share your details for a tailored quote.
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
        <EnquiryForm locationLabel="Chennai" />
      </div>
    </main>
  );
};

export default ChennaiTariff;
