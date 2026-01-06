import React from "react";
import "./WhatsappButton.css";

const WhatsappButton = () => {
  const whatsappNumber = "919444001122"; // Replace with actual number
  const message = encodeURIComponent(
    "Hello DRIZZLE Hotels, I would like to enquire about room availability."
  );
  const url = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={url}
      className="whatsapp-fab"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DRIZZLE on WhatsApp"
    >
      <span className="whatsapp-icon">
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          focusable="false"
          className="whatsapp-svg"
        >
          <path
            fill="currentColor"
            d="M16.04 4C9.955 4 5 8.955 5 15.04c0 2.39.784 4.61 2.126 6.42L5 27l5.69-2.088A10.95 10.95 0 0 0 16.04 26C22.125 26 27 21.045 27 14.96 27 8.955 22.125 4 16.04 4Zm0 1.8c5.21 0 9.16 3.95 9.16 9.16 0 5.13-3.95 9.16-9.16 9.16-1.58 0-3.16-.42-4.55-1.19l-.32-.18-3.37 1.24 1.2-3.27-.21-.34A8.82 8.82 0 0 1 6.88 15c0-5.21 3.95-9.16 9.16-9.16Zm-3.23 4.2c-.19 0-.5.07-.77.35-.27.28-1 1-1 2.43 0 1.43 1.02 2.81 1.17 3.01.14.19 1.97 3.16 4.87 4.3 2.41.95 2.9.86 3.42.8.52-.07 1.68-.69 1.92-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33-.29-.14-1.68-.83-1.94-.93-.26-.1-.45-.14-.64.14-.19.28-.74.93-.91 1.12-.17.19-.34.21-.64.07-.29-.14-1.21-.45-2.3-1.44-.85-.76-1.42-1.7-1.59-1.99-.17-.28-.02-.43.12-.57.12-.12.29-.33.43-.5.14-.17.19-.28.29-.47.1-.19.05-.36-.02-.5-.07-.14-.64-1.61-.89-2.21-.23-.57-.47-.6-.64-.61Z"
          />
        </svg>
      </span>
      <span className="whatsapp-label">WhatsApp</span>
    </a>
  );
};

export default WhatsappButton;
