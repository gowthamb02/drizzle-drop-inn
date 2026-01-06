import React from "react";
import { useNavigate } from "react-router-dom";
import GalleryCard from "../components/GalleryCard";
import { chennaiGalleryImages, ootyGalleryImages } from "../assets/imageData";
import "./GalleryLanding.css";

const GalleryLanding = () => {
  const navigate = useNavigate();

  return (
    <main className="page-container">
      <header className="gallery-landing-header">
        <h1 className="section-heading">Gallery</h1>
        <p className="section-subtitle">
          A visual preview of DRIZZLE in Chennai and Ooty. Light, open spaces
          that feel refreshingly familiar.
        </p>
      </header>
      <section className="grid grid-2">
        <GalleryCard
          title="Chennai Gallery"
          subtitle="Lobby, rooms and shared spaces from our Chennai hotel."
          image={chennaiGalleryImages[0]}
          onClick={() => navigate("/gallery/chennai")}
        />
        <GalleryCard
          title="Ooty Gallery"
          subtitle="Hillside frames and warm interiors from our Ooty hotel."
          image={ootyGalleryImages[0]}
          onClick={() => navigate("/gallery/ooty")}
        />
      </section>
    </main>
  );
};

export default GalleryLanding;
