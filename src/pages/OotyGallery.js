import React from "react";
import ImageSlider from "../components/ImageSlider";
import { ootyGalleryImages } from "../assets/imageData";
import "./GalleryDetail.css";

const OotyGallery = () => {
  return (
    <main className="page-container">
      <header className="gallery-detail-header">
        <h1 className="section-heading">Ooty Gallery</h1>
        <p className="section-subtitle">
          Frames from DRIZZLE Ooty – misty mornings, quiet corners and warm
          interiors.
        </p>
      </header>
      <ImageSlider images={ootyGalleryImages} label="Ooty gallery" />
    </main>
  );
};

export default OotyGallery;
