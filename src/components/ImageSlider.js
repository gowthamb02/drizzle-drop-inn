import React, { useState, useCallback } from "react";
import "./ImageSlider.css";

const ImageSlider = ({ images, label }) => {
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (nextIndex) => {
      if (images.length === 0) return;
      const safeIndex = (nextIndex + images.length) % images.length;
      setIndex(safeIndex);
    },
    [images.length]
  );

  const handlePrev = () => {
    goTo(index - 1);
  };

  const handleNext = () => {
    goTo(index + 1);
  };

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    event.currentTarget.dataset.startX = touch.clientX;
  };

  const handleTouchEnd = (event) => {
    const startX = Number(event.currentTarget.dataset.startX || 0);
    const endX = event.changedTouches[0].clientX;
    const diff = endX - startX;

    if (Math.abs(diff) < 40) return;
    if (diff < 0) handleNext();
    else handlePrev();
  };

  const handleWheel = (event) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      if (event.deltaX > 0) handleNext();
      else handlePrev();
    }
  };

  if (!images || images.length === 0) return null;

  return (
    <div
      className="slider-root"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="slider-main">
        <img src={images[index]} alt={`${label} ${index + 1}`} />
        <button
          type="button"
          className="slider-arrow slider-arrow-left"
          onClick={handlePrev}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          type="button"
          className="slider-arrow slider-arrow-right"
          onClick={handleNext}
          aria-label="Next image"
        >
          ›
        </button>
      </div>
      <div className="slider-dots">
        {images.map((_, i) => (
          <button
            key={String(i)}
            type="button"
            className={
              "slider-dot" + (i === index ? " slider-dot-active" : "")
            }
            onClick={() => goTo(i)}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
