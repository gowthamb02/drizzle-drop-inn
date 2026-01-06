import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsappButton from "./components/WhatsappButton";
import Home from "./pages/Home";
import ChennaiRooms from "./pages/ChennaiRooms";
import OotyRooms from "./pages/OotyRooms";
import GalleryLanding from "./pages/GalleryLanding";
import ChennaiGallery from "./pages/ChennaiGallery";
import OotyGallery from "./pages/OotyGallery";
import TariffLanding from "./pages/TariffLanding";
import ChennaiTariff from "./pages/ChennaiTariff";
import OotyTariff from "./pages/OotyTariff";
import EnquirySuccess from "./pages/EnquirySuccess";

const App = () => {
  return (
    <div className="main-shell">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms/chennai" element={<ChennaiRooms />} />
          <Route path="/rooms/ooty" element={<OotyRooms />} />
          <Route path="/gallery" element={<GalleryLanding />} />
          <Route path="/gallery/chennai" element={<ChennaiGallery />} />
          <Route path="/gallery/ooty" element={<OotyGallery />} />
          <Route path="/tariff" element={<TariffLanding />} />
          <Route path="/tariff/chennai" element={<ChennaiTariff />} />
          <Route path="/tariff/ooty" element={<OotyTariff />} />
          <Route path="/enquiry-success" element={<EnquirySuccess />} />
        </Routes>
      </div>
      <Footer />
      <WhatsappButton />
    </div>
  );
};

export default App;
