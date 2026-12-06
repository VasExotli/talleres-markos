import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(
    clientConfig.whatsappNumber,
    clientConfig.whatsappMessage
  );

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp con Only Gas"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-black/15 transition-colors hover:bg-[#0e7468] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
      </span>
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
