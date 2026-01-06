import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleBook = () => {
    navigate("/tariff/chennai");
  };

  return (
    <header className="navbar-root">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-logo">DRIZZLE DROP INN </span>
          <span className="navbar-tagline">Two destinations. One signature comfort.</span>
        </div>
        <div className="navbar-right">
          <nav className="navbar-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                "navbar-link" + (isActive ? " navbar-link-active" : "")
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                "navbar-link" + (isActive ? " navbar-link-active" : "")
              }
            >
              Gallery
            </NavLink>
            <NavLink
              to="/tariff"
              className={({ isActive }) =>
                "navbar-link" + (isActive ? " navbar-link-active" : "")
              }
            >
              Room / Tariff
            </NavLink>
          </nav>
          <button type="button" className="navbar-book" onClick={handleBook}>
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
