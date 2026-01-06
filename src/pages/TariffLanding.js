import React from "react";
import { useNavigate } from "react-router-dom";
import GalleryCard from "../components/GalleryCard";
import { heroChennai, heroOoty } from "../assets/imageData";
import "./TariffLanding.css";

const TariffLanding = () => {
  const navigate = useNavigate();

  return (
    <main className="page-container">
      <header className="tariff-landing-header">
        <h1 className="section-heading">Room & Tariff</h1>
        <p className="section-subtitle">
          Explore indicative tariff ranges across DRIZZLE Chennai and Ooty.
          Share your dates for a personalised quote.
        </p>
      </header>
      <section className="grid grid-2">
        <GalleryCard
          title="Chennai Tariff"
          subtitle="View Chennai room categories and indicative tariff bands."
          image={heroChennai}
          onClick={() => navigate("/tariff/chennai")}
        />
        <GalleryCard
          title="Ooty Tariff"
          subtitle="View Ooty room categories and indicative tariff bands."
          image={heroOoty}
          onClick={() => navigate("/tariff/ooty")}
        />
      </section>
    </main>
  );
};

export default TariffLanding;
