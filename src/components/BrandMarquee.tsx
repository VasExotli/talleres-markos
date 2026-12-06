import { motion, useReducedMotion } from "framer-motion";
import { clientConfig } from "../data/clientConfig";

export function BrandMarquee() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <section
        aria-label="Marcas y estándares de recambios"
        className="border-b py-4"
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderColor: "var(--border-hairline)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 sm:px-6 lg:px-8">
          {clientConfig.marqueeItems.map((item) => (
            <span
              key={item}
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--ink-muted)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Marcas y estándares de recambios"
      className="overflow-hidden border-b py-4 select-none"
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="flex w-max">
        <motion.div
          className="flex shrink-0 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 34,
          }}
        >
          {[0, 1].map((trackIndex) => (
            <div
              key={trackIndex}
              aria-hidden={trackIndex === 1}
              className="flex shrink-0 items-center"
            >
              {clientConfig.marqueeItems.map((item) => (
                <div key={`${trackIndex}-${item}`} className="flex items-center">
                  <span
                    className="font-mono-tech whitespace-nowrap px-5 text-xs font-medium uppercase tracking-[0.18em]"
                    style={{ color: "var(--ink)" }}
                  >
                    {item}
                  </span>
                  <span
                    className="font-mono-tech text-xs opacity-35"
                    style={{ color: "var(--ink-muted)" }}
                    aria-hidden="true"
                  >
                    /
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
