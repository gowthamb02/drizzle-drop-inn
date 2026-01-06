import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-root">
      <div className="footer-inner">
        <div className="footer-brand">
          <h4>DRIZZLE</h4>
          <p>
            DRIZZLE is a thoughtfully curated two-city hotel experience in Chennai
            and Ooty. Contemporary rooms, intuitive service and seamless comfort
            for both business and leisure stays.
          </p>
        </div>
        <div className="footer-grid">
          <div className="footer-column">
            <h5>Chennai</h5>
            <p>T: +91 44 4000 1122</p>
            <p>Near IT Corridor, Chennai</p>
          </div>
          <div className="footer-column">
            <h5>Ooty</h5>
            <p>T: +91 423 2200 889</p>
            <p>Hillside View, Ooty</p>
          </div>
          <div className="footer-column">
            <h5>Contact</h5>
            <p>E: stay@drizzlehotels.com</p>
            <p>Available 24/7 for enquiries</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DRIZZLE Hotels. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
