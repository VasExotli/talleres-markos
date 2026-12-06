import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { SmartImage } from "./SmartImage";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StickyProcess() {
  return (
    <section
      id="por-que-elegirnos"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Left Column */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <span
              className="font-mono-tech block text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              03 / Método de trabajo
            </span>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              Cómo trabajamos en {clientConfig.businessName}
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              Un taller independiente funciona por la palabra dada. Desde 2018
              aplicamos el mismo criterio en la calle Carmelo: diagnosticar bien
              a la primera y hablar claro contigo antes de cambiar una pieza.
            </p>

            {/* 4 Verifiable Differentiators */}
            <dl
              className="mt-8 border-t"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              {clientConfig.differentiators.map((diff) => (
                <div
                  key={diff.title}
                  className="flex items-start gap-3 border-b py-4"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  <div>
                    <dt
                      className="text-sm font-bold"
                      style={{ color: "var(--ink)" }}
                    >
                      {diff.title}
                    </dt>
                    <dd
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {diff.detail}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Scrolling Process Steps + Detail Photography */}
          <div className="space-y-6 lg:col-span-7">
            {clientConfig.processSteps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="border p-6 sm:p-8"
                style={{
                  backgroundColor: "var(--surface-elevated)",
                  borderColor: "var(--border-hairline)",
                  borderRadius: "var(--radius-card)",
                }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className="font-mono-tech text-2xl font-semibold sm:text-3xl"
                    style={{ color: "var(--accent-on-surface)" }}
                  >
                    {step.number}
                  </span>
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-widest"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    PASO {step.number} / 03
                  </span>
                </div>

                <h3
                  className="font-display mt-5 text-2xl font-bold tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {step.summary}
                </p>
                <p
                  className="mt-3 text-[15px] leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {step.detail}
                </p>
              </motion.article>
            ))}

            {/* Precision craft photograph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="border p-2 sm:p-2.5"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border-hairline)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <SmartImage
                slot={clientConfig.images.workshopDetail}
                aspectClassName="aspect-[16/10]"
              />
              <div
                className="font-mono-tech mt-2.5 flex items-center justify-between px-1 text-[11px] uppercase tracking-wider"
                style={{ color: "var(--ink-muted)" }}
              >
                <span>CONTROL DE PAR Y FRENADA</span>
                <span>{clientConfig.neighborhoodShort.toUpperCase()} · VALLADOLID</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
