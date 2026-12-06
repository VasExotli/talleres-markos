import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import {
  type BookingServiceKey,
  type BookingSlotOption,
  buildWhatsAppUrl,
  clientConfig,
} from "../data/clientConfig";

interface WhatsAppBuilderProps {
  selectedService: BookingServiceKey;
  onChangeService: (service: BookingServiceKey) => void;
}

export function WhatsAppBuilder({
  selectedService,
  onChangeService,
}: WhatsAppBuilderProps) {
  const [selectedSlot, setSelectedSlot] =
    useState<BookingSlotOption["label"]>("Mañana");
  const [vehicleModel, setVehicleModel] = useState("");

  const vehicleSnippet = vehicleModel.trim()
    ? ` para mi ${vehicleModel.trim()}`
    : "";

  const composedMessage = `Hola, me gustaría pedir cita en ${clientConfig.businessName} para ${selectedService}${vehicleSnippet} en horario de ${selectedSlot.toLowerCase()}. ¿Qué día tenéis hueco?`;

  const waUrl = buildWhatsAppUrl(clientConfig.whatsappNumber, composedMessage);

  return (
    <section
      id="pedir-cita"
      className="texture-contrast-grid border-b py-16 sm:py-24"
      style={{
        backgroundColor: "var(--surface-contrast)",
        color: "var(--ink-contrast)",
        borderColor: "var(--border-contrast)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Intro & Live Message Preview */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span
                className="font-mono-tech block text-xs uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                02 / Cita directa por WhatsApp
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Prepara tu mensaje y pide cita en 30 segundos
              </h2>
              <p
                className="mt-4 text-base leading-relaxed"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Elige el servicio y la franja que mejor te venga. Al pulsar el
                botón se abrirá WhatsApp con tu consulta lista para enviarla
                directamente al taller.
              </p>
            </div>

            <div
              className="mt-8 border p-5"
              style={{
                backgroundColor: "var(--surface-contrast-elevated)",
                borderColor: "var(--border-contrast)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-widest"
                  style={{ color: "var(--ink-contrast-muted)" }}
                >
                  Vista previa del mensaje
                </span>
                <span className="font-mono-tech text-[11px] text-emerald-400">
                  ● WhatsApp directo
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-100">
                &ldquo;{composedMessage}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Interactive Builder */}
          <div
            className="border p-6 sm:p-8 lg:col-span-7"
            style={{
              backgroundColor: "var(--surface-contrast-elevated)",
              borderColor: "var(--border-contrast)",
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Step 1: Service Picker with layoutId pill */}
            <div>
              <span
                className="font-mono-tech block text-xs uppercase tracking-widest"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                01 · ¿Qué necesita tu vehículo?
              </span>
              <div
                role="radiogroup"
                aria-label="Seleccionar servicio"
                className="mt-3 flex flex-wrap gap-2"
              >
                {clientConfig.bookingServices.map((service) => {
                  const isActive = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => onChangeService(service)}
                      className="relative min-h-[44px] px-4 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      style={{
                        color: isActive
                          ? "var(--accent-ink)"
                          : "var(--ink-contrast)",
                        borderRadius: "var(--radius-btn)",
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="booking-service-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0"
                          style={{
                            backgroundColor: "var(--accent)",
                            borderRadius: "var(--radius-btn)",
                          }}
                        />
                      )}
                      {!isActive && (
                        <span
                          className="absolute inset-0 border"
                          style={{
                            borderColor: "var(--border-contrast)",
                            borderRadius: "var(--radius-btn)",
                          }}
                        />
                      )}
                      <span className="relative z-10">{service}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Preferred Slot (Mañana / Tarde) with layoutId pill */}
            <div className="mt-7">
              <span
                className="font-mono-tech block text-xs uppercase tracking-widest"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                02 · Franja horaria preferida (L–V · 08:00 a 16:00)
              </span>
              <div
                role="radiogroup"
                aria-label="Seleccionar franja horaria"
                className="mt-3 grid grid-cols-2 gap-2 border p-1"
                style={{
                  borderColor: "var(--border-contrast)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                {clientConfig.bookingSlots.map((slot) => {
                  const isActive = selectedSlot === slot.label;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelectedSlot(slot.label)}
                      className="relative flex min-h-[48px] flex-col items-center justify-center px-3 py-2 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      style={{
                        color: isActive
                          ? "var(--accent-ink)"
                          : "var(--ink-contrast)",
                        borderRadius: "var(--radius-btn)",
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="booking-slot-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0"
                          style={{
                            backgroundColor: "var(--accent)",
                            borderRadius: "var(--radius-btn)",
                          }}
                        />
                      )}
                      <span className="relative z-10 text-sm font-semibold">
                        {slot.label}
                      </span>
                      <span
                        className={`font-mono-tech relative z-10 text-[11px] ${
                          isActive ? "opacity-90" : "opacity-65"
                        }`}
                      >
                        {slot.hoursHint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Vehicle Field */}
            <div className="mt-7">
              <label
                htmlFor="vehicle-input"
                className="font-mono-tech block text-xs uppercase tracking-widest"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                03 · Modelo y año del vehículo (opcional)
              </label>
              <input
                id="vehicle-input"
                type="text"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                placeholder="Ej. Volkswagen Golf 2018 o SEAT León"
                className="mt-2.5 min-h-[44px] w-full border bg-transparent px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                style={{
                  borderColor: "var(--border-contrast)",
                  borderRadius: "var(--radius-btn)",
                }}
              />
            </div>

            {/* Submit Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="group inline-flex min-h-[50px] flex-1 items-center justify-center gap-2.5 px-6 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enviar consulta por WhatsApp</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <a
                href={clientConfig.phoneHref}
                className="font-mono-tech inline-flex min-h-[50px] items-center justify-center gap-2 border px-5 text-sm font-medium transition-colors hover:bg-white/5"
                style={{
                  borderColor: "var(--border-contrast)",
                  color: "var(--ink-contrast)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{clientConfig.phoneShort}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
