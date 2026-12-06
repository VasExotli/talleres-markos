import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";
import { SmartImage } from "./SmartImage";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // GPU-only subtle scroll depth inside overflow-hidden frame
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.whatsappMessage
  );

  const variant = clientConfig.heroVariant;

  if (variant === "poster") {
    return (
      <section
        ref={containerRef}
        className="relative overflow-hidden border-b"
        style={{
          backgroundColor: "var(--surface-contrast)",
          borderColor: "var(--border-hairline)",
          color: "var(--ink-contrast)",
        }}
      >
        <motion.div
          style={{ y: imageParallaxY }}
          className="absolute inset-0 scale-105 opacity-45"
        >
          <SmartImage
            slot={clientConfig.images.hero}
            aspectClassName="h-full w-full"
            priority
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/35"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="font-mono-tech mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs tracking-wider text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {clientConfig.googleRating} ★ · {clientConfig.reviewCount} reseñas en Google
              </span>
              <span aria-hidden="true">/</span>
              <span>{clientConfig.experienceLabel}</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {clientConfig.heroHeadlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.75,
                      delay: i * 0.1,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg"
            >
              {clientConfig.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 px-6 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <span>{clientConfig.primaryCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <a
                href={clientConfig.phoneHref}
                className="font-mono-tech inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/25 bg-black/40 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{clientConfig.phoneShort}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  const isSplit = variant === "split";

  return (
    <section
      ref={containerRef}
      className="relative border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top architectural telemetry bar */}
        <div
          className="font-mono-tech flex flex-wrap items-center justify-between gap-3 border-b py-3 text-[11px] uppercase tracking-widest"
          style={{
            borderColor: "var(--border-hairline)",
            color: "var(--ink-muted)",
          }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: "var(--ink)" }}>
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
              {clientConfig.googleRating} ★ · {clientConfig.reviewCount} reseñas en Google
            </span>
            <span aria-hidden="true">/</span>
            <span>{clientConfig.experienceLabel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{clientConfig.addressShort}</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div
          className={`grid grid-cols-1 gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 ${
            isSplit ? "lg:items-center lg:py-16" : "lg:items-end lg:py-16"
          }`}
        >
          {/* Left Typography & CTAs */}
          <div className={isSplit ? "lg:col-span-6" : "lg:col-span-7"}>
            <h1
              className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.75rem]"
              style={{ color: "var(--ink)" }}
            >
              {clientConfig.heroHeadlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.72,
                      delay: index * 0.1,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--ink-muted)" }}
            >
              {clientConfig.subheadline}
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 px-6 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <span>{clientConfig.primaryCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href={clientConfig.phoneHref}
                whileTap={{ scale: 0.97 }}
                className="font-mono-tech inline-flex min-h-[48px] items-center justify-center gap-2.5 border px-5 text-sm font-medium transition-colors hover:opacity-80"
                style={{
                  backgroundColor: "var(--surface-elevated)",
                  borderColor: "var(--border-hairline)",
                  color: "var(--ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{clientConfig.phoneShort}</span>
              </motion.a>
            </motion.div>

            {/* Quick specs row */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-10 grid grid-cols-2 gap-4 border-t pt-6 sm:grid-cols-3"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <div>
                <dt
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Horario L–V
                </dt>
                <dd
                  className="font-mono-tech mt-1 text-sm font-medium"
                  style={{ color: "var(--ink)" }}
                >
                  08:00 – 16:00
                </dd>
              </div>
              <div>
                <dt
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Zona
                </dt>
                <dd
                  className="mt-1 text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {clientConfig.neighborhoodShort} · {clientConfig.city}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Presupuesto
                </dt>
                <dd
                  className="mt-1 text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  Previo sin compromiso
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right Framed Workshop Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EDITORIAL_EASE }}
            className={isSplit ? "lg:col-span-6" : "lg:col-span-5"}
          >
            <div
              className="border p-2 sm:p-2.5"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-hairline)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div className="overflow-hidden">
                <motion.div style={{ y: imageParallaxY }} className="scale-[1.04]">
                  <SmartImage
                    slot={clientConfig.images.hero}
                    aspectClassName={isSplit ? "aspect-[4/3]" : "aspect-[16/11] lg:aspect-[4/4.3]"}
                    priority
                  />
                </motion.div>
              </div>

              <div
                className="font-mono-tech mt-2.5 flex items-center justify-between gap-2 px-1 text-[11px] uppercase tracking-wider"
                style={{ color: "var(--ink-muted)" }}
              >
                <span>00 / TALLER MULTIMARCA</span>
                <span>{clientConfig.coordinatesLabel}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
