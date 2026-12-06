import { useState } from "react";
import { ImageOff } from "lucide-react";
import type { ClientImageSlot } from "../data/clientConfig";

interface SmartImageProps {
  slot: ClientImageSlot;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function SmartImage({
  slot,
  aspectClassName = "aspect-[4/3]",
  className = "",
  imgClassName = "",
  priority = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!slot.src || hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden border border-dashed p-5 ${aspectClassName} ${className}`}
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderColor: "var(--border-hairline)",
          borderRadius: "var(--radius-card)",
          color: "var(--ink-muted)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider">
            {slot.label}
          </span>
          <ImageOff className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="font-mono-tech text-xs font-medium" style={{ color: "var(--ink)" }}>
            {slot.recommendedSize}
          </p>
          <p className="text-xs opacity-80">
            Búsqueda sugerida: &ldquo;{slot.unsplashQuery}&rdquo;
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${aspectClassName} ${className}`}
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderRadius: "var(--radius-card)",
      }}
    >
      <img
        src={slot.src}
        alt={slot.alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
