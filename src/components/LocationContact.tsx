import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";

export function LocationContact() {
  const waUrl = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.whatsappMessage
  );

  return (
    <section
      id="ubicacion"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 lg:mb-12">
          <span
            className="font-mono-tech block text-xs uppercase tracking-widest"
            style={{ color: "var(--accent-on-surface)" }}
          >
            05 / Ubicación y horario
          </span>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            Encuéntranos en {clientConfig.neighborhoodShort}, {clientConfig.city}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Info Column */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-8 lg:col-span-5"
            style={{
              backgroundColor: "var(--surface-elevated)",
              borderColor: "var(--border-hairline)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="space-y-7">
              {/* Address */}
              <div>
                <div className="flex items-center gap-2">
                  <MapPin
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech text-xs uppercase tracking-widest"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Dirección del taller
                  </span>
                </div>
                <p
                  className="mt-2 text-lg font-bold leading-snug"
                  style={{ color: "var(--ink)" }}
                >
                  {clientConfig.address}
                </p>
                <a
                  href={clientConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 transition-opacity hover:opacity-75"
                  style={{ color: "var(--accent-on-surface)" }}
                >
                  <span>Cómo llegar en Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Opening Hours */}
              <div
                className="border-t pt-6"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div className="flex items-center gap-2">
                  <Clock
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech text-xs uppercase tracking-widest"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Horario de atención
                  </span>
                </div>

                <dl className="mt-3 space-y-3">
                  {clientConfig.openingHours.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <dt
                        className="text-sm font-medium"
                        style={{ color: "var(--ink)" }}
                      >
                        {row.days}
                      </dt>
                      <dd
                        className="font-mono-tech text-sm font-semibold"
                        style={{ color: "var(--ink)" }}
                      >
                        {row.hours}
                      </dd>
                      {row.note && (
                        <p
                          className="w-full text-xs"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {row.note}
                        </p>
                      )}
                    </div>
                  ))}
                </dl>
              </div>

              {/* Phone */}
              <div
                className="border-t pt-6"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <span
                  className="font-mono-tech block text-xs uppercase tracking-widest"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Teléfono y cita previa
                </span>
                <a
                  href={clientConfig.phoneHref}
                  className="font-mono-tech mt-2 inline-flex min-h-[44px] items-center gap-2.5 text-xl font-bold tracking-tight transition-opacity hover:opacity-75"
                  style={{ color: "var(--ink)" }}
                >
                  <Phone
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  <span>{clientConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 px-5 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Responsive Google Maps Iframe */}
          <div
            className="border p-2 sm:p-2.5 lg:col-span-7"
            style={{
              backgroundColor: "var(--surface-elevated)",
              borderColor: "var(--border-hairline)",
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Sustituir src por el enlace iframe oficial de Google Business Profile si se desea personalizar */}
            <iframe
              title={`Mapa de ubicación de ${clientConfig.businessName} en ${clientConfig.address}`}
              src={clientConfig.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] min-h-[300px] w-full border-0 lg:h-full lg:min-h-[420px]"
              style={{ borderRadius: "var(--radius-card)" }}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
