import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#por-que-elegirnos", label: "Cómo trabajamos" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#ubicacion", label: "Ubicación" },
];

interface NavbarProps {
  isDark: boolean;
  onToggleColorMode: () => void;
}

export function Navbar({ isDark, onToggleColorMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappDirectUrl = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.whatsappMessage
  );

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "color-mix(in srgb, var(--surface) 88%, transparent)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#"
          className="flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: "var(--ink)" }}
        >
          <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
            {clientConfig.businessName}
          </span>
          <span
            className="font-mono-tech hidden text-[11px] uppercase tracking-widest sm:inline"
            style={{ color: "var(--ink-muted)" }}
          >
            {clientConfig.neighborhoodShort} · {clientConfig.foundedYear}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--ink)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={clientConfig.phoneHref}
            className="font-mono-tech hidden lg:inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-75 min-h-[44px] px-2"
            style={{ color: "var(--ink)" }}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{clientConfig.phoneShort}</span>
          </a>

          <button
            type="button"
            onClick={onToggleColorMode}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            title={isDark ? "Modo claro" : "Modo oscuro"}
            className="inline-flex h-10 w-10 items-center justify-center border cursor-pointer transition-opacity hover:opacity-80"
            style={{
              backgroundColor: "var(--surface-elevated)",
              borderColor: "var(--border-hairline)",
              color: "var(--ink)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <motion.a
            href="#pedir-cita"
            whileTap={{ scale: 0.97 }}
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 px-4 text-xs font-semibold tracking-wide transition-colors"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            <span>Pedir cita</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-11 w-11 items-center justify-center border md:hidden"
            style={{
              borderColor: "var(--border-hairline)",
              color: "var(--ink)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t px-4 py-4 md:hidden"
            style={{
              backgroundColor: "var(--surface-elevated)",
              borderColor: "var(--border-hairline)",
            }}
          >
            <nav aria-label="Navegación móvil" className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b text-base font-medium"
                  style={{
                    color: "var(--ink)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <a
                href={clientConfig.phoneHref}
                className="font-mono-tech flex min-h-[44px] items-center justify-center gap-2 border px-4 text-sm font-medium"
                style={{
                  borderColor: "var(--border-hairline)",
                  color: "var(--ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Llamar al {clientConfig.phoneShort}</span>
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 px-4 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <span>{clientConfig.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
