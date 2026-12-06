import { useEffect } from "react";
import { X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

export type LegalDocType = "aviso" | "privacidad" | "cookies" | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const titles: Record<Exclude<LegalDocType, null>, string> = {
    aviso: "Aviso Legal (LSSI-CE)",
    privacidad: "Política de Privacidad (RGPD)",
    cookies: "Política de Cookies",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto border p-6 sm:p-8"
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderColor: "var(--border-hairline)",
          color: "var(--ink)",
          borderRadius: "var(--radius-card)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <h3 id="legal-modal-title" className="font-display text-xl font-bold">
            {titles[activeDoc]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana legal"
            className="inline-flex h-10 w-10 items-center justify-center border cursor-pointer"
            style={{
              borderColor: "var(--border-hairline)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="mt-5 space-y-4 text-sm leading-relaxed"
          style={{ color: "var(--ink-muted)" }}
        >
          {activeDoc === "aviso" && (
            <>
              <p>
                En cumplimiento de la Ley 34/2002 (LSSI-CE), se informa que la
                titularidad de este sitio web corresponde a{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {clientConfig.legal.legalEntity}
                </strong>
                , con NIF{" "}
                <span className="font-mono-tech">
                  {clientConfig.legal.nifPlaceholder}
                </span>{" "}
                y domicilio profesional en {clientConfig.address}.
              </p>
              <p>
                Teléfono de atención:{" "}
                <a
                  href={clientConfig.phoneHref}
                  className="underline"
                  style={{ color: "var(--ink)" }}
                >
                  {clientConfig.phoneDisplay}
                </a>
                . Correo electrónico de contacto:{" "}
                {clientConfig.legal.emailPlaceholder}.
              </p>
            </>
          )}

          {activeDoc === "privacidad" && (
            <>
              <p>
                De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la LOPDGDD,
                los datos facilitados voluntariamente por el usuario mediante
                llamada telefónica o WhatsApp serán tratados por{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {clientConfig.legal.legalEntity}
                </strong>{" "}
                exclusivamente para gestionar citas previas y presupuestos del taller.
              </p>
              <p>
                No se cederán datos a terceros salvo obligación legal. Puedes
                ejercer tus derechos de acceso, rectificación, supresión y
                oposición escribiendo a {clientConfig.legal.emailPlaceholder}.
              </p>
            </>
          )}

          {activeDoc === "cookies" && (
            <>
              <p>
                Esta página web utiliza únicamente recursos técnicos esenciales
                para su correcta visualización. La integración del mapa de
                ubicación de Google Maps puede cargar cookies de terceros al
                interactuar con el visor cartográfico.
              </p>
              <p>
                Puedes restringir, bloquear o borrar las cookies desde la
                configuración habitual de tu navegador en cualquier momento.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
