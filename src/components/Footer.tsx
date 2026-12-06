import { useState } from "react";
import { Phone } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { type LegalDocType, LegalModal } from "./LegalModal";

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <>
      <footer
        className="pt-12 pb-24 sm:pb-14"
        style={{
          backgroundColor: "var(--surface-contrast)",
          color: "var(--ink-contrast)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="grid grid-cols-1 gap-8 border-b pb-10 md:grid-cols-12"
            style={{ borderColor: "var(--border-contrast)" }}
          >
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-bold tracking-tight">
                {clientConfig.businessName}
              </p>
              <p
                className="mt-2 max-w-sm text-sm leading-relaxed"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                {clientConfig.businessTagline}. {clientConfig.experienceLabel}.
              </p>
            </div>

            <div className="space-y-2 md:col-span-4">
              <p
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Taller y contacto
              </p>
              <p className="text-sm">{clientConfig.address}</p>
              <div>
                <a
                  href={clientConfig.phoneHref}
                  className="font-mono-tech inline-flex min-h-[36px] items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{clientConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="space-y-2 md:col-span-3">
              <p
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Horario
              </p>
              {clientConfig.openingHours.map((row) => (
                <p key={row.days} className="text-sm">
                  <span style={{ color: "var(--ink-contrast-muted)" }}>
                    {row.days}:{" "}
                  </span>
                  <span className="font-mono-tech">{row.hours}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
            <p style={{ color: "var(--ink-contrast-muted)" }}>
              © {new Date().getFullYear()} {clientConfig.legal.legalEntity} · NIF{" "}
              <span className="font-mono-tech">
                {clientConfig.legal.nifPlaceholder}
              </span>
            </p>

            <nav
              aria-label="Enlaces legales"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <button
                type="button"
                onClick={() => setLegalDoc("aviso")}
                className="min-h-[36px] cursor-pointer underline-offset-4 hover:underline"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Aviso Legal
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc("privacidad")}
                className="min-h-[36px] cursor-pointer underline-offset-4 hover:underline"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Política de Privacidad
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc("cookies")}
                className="min-h-[36px] cursor-pointer underline-offset-4 hover:underline"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Política de Cookies
              </button>
            </nav>
          </div>
        </div>
      </footer>

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
