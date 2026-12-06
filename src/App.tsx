import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { BrandMarquee } from "./components/BrandMarquee";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { LocationContact } from "./components/LocationContact";
import { Navbar } from "./components/Navbar";
import { PreviewBanner } from "./components/PreviewBanner";
import { ReviewsSection } from "./components/ReviewsSection";
import { ServicesGrid } from "./components/ServicesGrid";
import { StickyProcess } from "./components/StickyProcess";
import { WhatsAppBuilder } from "./components/WhatsAppBuilder";
import { type BookingServiceKey, clientConfig } from "./data/clientConfig";
import { THEME_PRESETS, getThemeStyle } from "./data/themePresets";

export function App() {
  const [selectedBookingService, setSelectedBookingService] =
    useState<BookingServiceKey>("Pre-ITV");

  const activePreset = THEME_PRESETS[clientConfig.theme];
  const themeStyle = getThemeStyle(clientConfig.theme);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          ...themeStyle,
          backgroundColor: "var(--surface)",
          color: "var(--ink)",
        }}
        className={`min-h-screen overflow-x-clip ${activePreset.textureClass}`}
      >
        <PreviewBanner />
        <Navbar />
        <main>
          <Hero />
          <BrandMarquee />
          <ServicesGrid onSelectServiceForBooking={setSelectedBookingService} />
          <WhatsAppBuilder
            selectedService={selectedBookingService}
            onChangeService={setSelectedBookingService}
          />
          <StickyProcess />
          <ReviewsSection />
          <LocationContact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
