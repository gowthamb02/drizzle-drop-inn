import React from "react";
import { useNavigate } from "react-router-dom";
import { heroChennai, heroOoty } from "../assets/imageData";
import AmenityCard from "../components/AmenityCard";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="home-root">
      <section className="hero">
        <div className="hero-auras">
          <span className="hero-blob hero-blob-1" />
          <span className="hero-blob hero-blob-2" />
        </div>
        <div className="hero-left">
          <span className="hero-kicker">DRIZZLE HOTELS</span>
          <h1>
            A two-city stay crafted around{" "}
            <span className="hero-highlight">ease, light and comfort.</span>
          </h1>
          <p>
            Discover DRIZZLE Chennai for effortless business stays and DRIZZLE
            Ooty for slow mountain escapes. Two distinct locations, one familiar
            warmth every time you check in.
          </p>
          <div className="hero-badges">
            <div className="hero-badge">
              <span className="hero-badge-title">Chennai</span>
              <span className="hero-badge-text">Business-ready, city centric.</span>
            </div>
            <div className="hero-badge">
              <span className="hero-badge-title">Ooty</span>
              <span className="hero-badge-text">
                Misty mornings, crafted slow stays.
              </span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-card hero-card-animate" onClick={() => navigate("/rooms/chennai")}>
            <div className="hero-card-image">
              <img src={heroChennai} alt="DRIZZLE Chennai" />
              <div className="hero-card-overlay" />
            </div>
            <div className="hero-card-body">
              <h3>Chennai</h3>
              <p>Moments away from the IT corridor. Modern rooms, city views.</p>
              <span className="hero-card-cta">Explore rooms</span>
            </div>
          </div>
          <div className="hero-card hero-card-animate" onClick={() => navigate("/rooms/ooty")}>
            <div className="hero-card-image">
              <img src={heroOoty} alt="DRIZZLE Ooty" />
              <div className="hero-card-overlay" />
            </div>
            <div className="hero-card-body">
              <h3>Ooty</h3>
              <p>
                A hillside retreat with airy rooms, soft hues and pine-framed views.
              </p>
              <span className="hero-card-cta">Explore rooms</span>
            </div>
          </div>
        </div>
      </section>
      <div className="gap">
      <section className="page-container home-about">
        <div className="home-about-text">
          <h2 className="section-heading">About DRIZZLE</h2>
          <p className="home-about-lead">
            DRIZZLE is designed for guests who love clean lines, intuitive comfort
            and quiet, premium spaces. We keep the visual noise low, and the
            experience high.
          </p>
          <p className="home-about-body">
            Whether you choose the urban rhythm of Chennai or the cool pause of
            Ooty, every DRIZZLE room is layered with thoughtful details: muted
            palettes, generous bedding, warm lighting and smart touches that work
            effortlessly around your day.
          </p>
        </div>
        <div className="home-about-stats">
          <div>
            <span className="home-stat-number">2</span>
            <span className="home-stat-label">Destinations</span>
          </div>
          <div>
            <span className="home-stat-number">24x7</span>
            <span className="home-stat-label">Concierge Support</span>
          </div>
          <div>
            <span className="home-stat-number">Premium</span>
            <span className="home-stat-label">Mattresses & Linen</span>
          </div>
        </div>
      </section>

      <section className="page-container home-amenities">
        <div className="home-about-gap">
        <div className="home-amenities-header">
          <h2 className="section-heading">Why guests choose DRIZZLE</h2>
          <p className="section-subtitle">
            Subtle design, considered amenities and a calm, bright aesthetic across
            both Chennai and Ooty.
          </p>
        </div>
        <div className="grid grid-3">
          <AmenityCard
            title="Light-filled rooms"
            description="Large windows, layered sheers and blackout blinds for the right amount of light at any hour."
            icon="☀️"
          />
          <AmenityCard
            title="Smart workspaces"
            description="Ergonomic chairs, generous desk space and fast Wi‑Fi make work days effortless."
            icon="💻"
          />
          <AmenityCard
            title="Curated bedding"
            description="Premium mattresses, layered pillows and crisp linen for deeper, more restful sleep."
            icon="🛏️"
          />
          <AmenityCard
            title="Thoughtful dining"
            description="All‑day dining with balanced menus, comforting classics and healthy options on rotation."
            icon="🍽️"
          />
          <AmenityCard
            title="Steady connectivity"
            description="High‑speed Wi‑Fi and ample charging points wherever you choose to settle in."
            icon="📶"
          />
          <AmenityCard
            title="Intuitive service"
            description="Low‑touch, responsive teams that respect your time and privacy while staying attentive."
            icon="🤝"
          />
        </div> </div>
      </section>
      </div>
    </main>
  );
};

export default Home;
