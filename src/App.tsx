import { useEffect, useState } from "react";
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
import {
  type ColorMode,
  THEME_PRESETS,
  getResolvedTheme,
} from "./data/themePresets";

export function App() {
  const [selectedBookingService, setSelectedBookingService] =
    useState<BookingServiceKey>("Pre-ITV");

  const storageKey = `theme-mode:${clientConfig.businessName}`;
  const defaultMode: ColorMode = THEME_PRESETS[clientConfig.theme].isDark
    ? "dark"
    : "light";

  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return defaultMode;
  });

  const resolvedTheme = getResolvedTheme(clientConfig.theme, colorMode);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, colorMode);
    } catch {
      // Ignore storage access errors
    }
    const vars = resolvedTheme.style as Record<string, string>;
    if (vars["--surface"]) {
      document.body.style.backgroundColor = vars["--surface"];
    }
    if (vars["--ink"]) {
      document.body.style.color = vars["--ink"];
    }
  }, [colorMode, resolvedTheme.style, storageKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          ...resolvedTheme.style,
          backgroundColor: "var(--surface)",
          color: "var(--ink)",
        }}
        className={`min-h-screen overflow-x-clip ${resolvedTheme.textureClass}`}
      >
        <PreviewBanner />
        <Navbar
          isDark={resolvedTheme.isDark}
          onToggleColorMode={() =>
            setColorMode((prev) => (prev === "dark" ? "light" : "dark"))
          }
        />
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
