import { useState } from "react";
import { X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

export function PreviewBanner() {
  const [showPreviewBanner, setShowPreviewBanner] = useState(true);

  if (!showPreviewBanner) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Aviso de vista previa"
      className="bg-slate-900 text-white text-xs py-2 px-4 border-b border-white/10"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="hidden sm:block w-8" aria-hidden="true" />
        <p className="text-center leading-snug tracking-wide text-slate-100">
          Propuesta de diseño web preparada para{" "}
          <span className="font-semibold text-white">
            {clientConfig.businessName}
          </span>{" "}
          · Vista previa interactiva
        </p>
        <button
          type="button"
          onClick={() => setShowPreviewBanner(false)}
          aria-label="Cerrar aviso de vista previa"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
