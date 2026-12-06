import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Disc,
  Droplets,
  Gauge,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  type BookingServiceKey,
  type ServiceIconName,
  clientConfig,
} from "../data/clientConfig";

const ICON_MAP: Record<ServiceIconName, typeof Wrench> = {
  wrench: Wrench,
  "shield-check": ShieldCheck,
  droplets: Droplets,
  disc: Disc,
  cpu: Cpu,
  gauge: Gauge,
};

interface ServicesGridProps {
  onSelectServiceForBooking: (service: BookingServiceKey) => void;
}

export function ServicesGrid({ onSelectServiceForBooking }: ServicesGridProps) {
  const handleSelect = (preset: BookingServiceKey) => {
    onSelectServiceForBooking(preset);
    const el = document.getElementById("pedir-cita");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="servicios"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 grid grid-cols-1 gap-4 lg:mb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span
              className="font-mono-tech block text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              01 / Especialidades
            </span>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]"
              style={{ color: "var(--ink)" }}
            >
              Servicios de mecánica en Delicias
            </h2>
          </div>
          <p
            className="text-base leading-relaxed lg:col-span-5"
            style={{ color: "var(--ink-muted)" }}
          >
            Mantenimiento diario, diagnosis electrónica y puesta a punto para
            turismos y motos, siempre con explicación directa antes de empezar.
          </p>
        </div>

        {/* Seamless 1px hairline architectural grid */}
        <div
          className="grid grid-cols-1 gap-px border sm:grid-cols-2 lg:grid-cols-3"
          style={{
            backgroundColor: "var(--border-hairline)",
            borderColor: "var(--border-hairline)",
            borderRadius: "var(--radius-card)",
          }}
        >
          {clientConfig.services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between p-6 sm:p-8 transition-colors"
                style={{ backgroundColor: "var(--surface-elevated)" }}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="font-mono-tech text-xs font-medium tracking-wider"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {service.index}
                    </span>
                    <Icon
                      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: "var(--accent-on-surface)" }}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className="font-display mt-6 text-xl font-bold tracking-tight"
                    style={{ color: "var(--ink)" }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="mt-3 text-[15px] leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className="mt-8 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {service.specTag}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSelect(service.bookingPreset)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer"
                    style={{ color: "var(--ink)" }}
                  >
                    <span>Pedir cita</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
