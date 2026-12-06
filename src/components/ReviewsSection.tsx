import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ReviewsSection() {
  return (
    <section
      id="resenas"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Rating Readout */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b pb-8 lg:mb-14 lg:flex-row lg:items-end"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <div>
            <span
              className="font-mono-tech block text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              04 / Opiniones verificadas
            </span>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              Lo que dicen los conductores de Valladolid
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className="font-mono-tech text-3xl font-bold sm:text-4xl"
                  style={{ color: "var(--ink)" }}
                >
                  {clientConfig.googleRating}
                </span>
                <span
                  className="font-mono-tech text-sm"
                  style={{ color: "var(--ink-muted)" }}
                >
                  / 5
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1" aria-label="Valoración de 4,6 sobre 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                    aria-hidden="true"
                  />
                ))}
                <span
                  className="font-mono-tech ml-2 text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {clientConfig.reviewCount} reseñas en Google
                </span>
              </div>
            </div>

            <a
              href={clientConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 border px-4 text-xs font-semibold transition-opacity hover:opacity-75"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-hairline)",
                color: "var(--ink)",
                borderRadius: "var(--radius-btn)",
              }}
            >
              <span>Ver reseñas en Google</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3 Google Maps Style Review Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {clientConfig.reviews.map((review, index) => (
            <motion.article
              key={review.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="flex flex-col justify-between border p-6 sm:p-7"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-hairline)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono-tech flex h-9 w-9 shrink-0 items-center justify-center border text-xs font-semibold"
                      style={{
                        borderColor: "var(--border-hairline)",
                        color: "var(--ink)",
                        borderRadius: "var(--radius-btn)",
                      }}
                      aria-hidden="true"
                    >
                      {review.initials}
                    </span>
                    <div>
                      <p
                        className="text-sm font-bold"
                        style={{ color: "var(--ink)" }}
                      >
                        {review.author}
                      </p>
                      <p
                        className="font-mono-tech text-[11px]"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {review.dateLabel}
                      </p>
                    </div>
                  </div>

                  <span
                    className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 border"
                    style={{
                      borderColor: "var(--border-hairline)",
                      color: "var(--ink-muted)",
                      borderRadius: "var(--radius-btn)",
                    }}
                  >
                    Google
                  </span>
                </div>

                <div
                  className="mt-4 flex items-center gap-0.5"
                  aria-label={`${review.rating} de 5 estrellas`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote
                  className="mt-4 text-[15px] leading-relaxed"
                  style={{ color: "var(--ink)" }}
                >
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <div
                className="font-mono-tech mt-6 border-t pt-3 text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-hairline)",
                  color: "var(--ink-muted)",
                }}
              >
                Reseña de Google · {review.serviceTag}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
