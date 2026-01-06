import React from "react";
import ImageSlider from "../components/ImageSlider";
import { chennaiGalleryImages } from "../assets/imageData";
import "./GalleryDetail.css";

const ChennaiGallery = () => {
  return (
    <main className="page-container">
      <header className="gallery-detail-header">
        <h1 className="section-heading">Chennai Gallery</h1>
        <p className="section-subtitle">
          From arrival to unwind – a closer look at DRIZZLE Chennai&apos;s
          public spaces and rooms.
        </p>
      </header>
      <ImageSlider images={chennaiGalleryImages} label="Chennai gallery" />
    </main>
  );
};

export default ChennaiGallery;
