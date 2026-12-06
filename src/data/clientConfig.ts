import type { HeroVariant, ThemeKey } from "./themePresets";

export type ServiceIconName =
  | "wrench"
  | "shield-check"
  | "droplets"
  | "disc"
  | "cpu"
  | "gauge";

export type BookingServiceKey =
  | "Pre-ITV"
  | "Revisión"
  | "Avería"
  | "Frenos"
  | "Diagnosis";

export interface ClientService {
  index: string;
  title: string;
  description: string;
  specTag: string;
  icon: ServiceIconName;
  bookingPreset: BookingServiceKey;
}

export interface ClientReview {
  author: string;
  initials: string;
  rating: 5 | 4;
  dateLabel: string;
  serviceTag: string;
  text: string;
}

export interface ClientImageSlot {
  src: string | null; // Sustituir null por ruta local o URL verificada
  alt: string;
  recommendedSize: string;
  unsplashQuery: string;
  label: string;
}

export interface BookingSlotOption {
  id: "manana" | "tarde";
  label: "Mañana" | "Tarde";
  hoursHint: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
  note?: string;
}

export interface ClientConfig {
  // Control visual y plantilla (cambiar aquí para clonar a otro taller en 5 min)
  theme: ThemeKey;
  heroVariant: HeroVariant;

  // Identidad y ubicación
  businessName: string;
  businessTagline: string;
  niche: string;
  city: string;
  neighborhood: string;
  neighborhoodShort: string;
  foundedYear: number;
  experienceLabel: string;

  // Hero & propuesta de valor
  heroHeadlineLines: string[];
  subheadline: string;
  primaryCtaLabel: string;

  // Contacto y WhatsApp
  phoneDisplay: string;
  phoneShort: string;
  phoneHref: string;
  whatsappNumber: string; // Dígitos sin "+"
  whatsappMessage: string;

  // Dirección y horarios
  address: string;
  addressShort: string;
  coordinatesLabel: string;
  openingHours: OpeningHourRow[];

  // Prueba social Google
  googleRating: string;
  reviewCount: number;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;

  // Ticker de marcas y estándares
  marqueeItems: string[];

  // Servicios y constructor de cita
  services: ClientService[];
  bookingServices: BookingServiceKey[];
  bookingSlots: BookingSlotOption[];

  // Diferenciadores y proceso
  differentiators: { title: string; detail: string }[];
  processSteps: ProcessStep[];

  // Reseñas
  reviews: ClientReview[];

  // Imágenes
  images: {
    hero: ClientImageSlot;
    workshopDetail: ClientImageSlot;
  };

  // Datos legales (LSSI-CE / RGPD)
  legal: {
    legalEntity: string;
    nifPlaceholder: string;
    emailPlaceholder: string;
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export const clientConfig: ClientConfig = {
  theme: "obsidian-racing",
  heroVariant: "poster",

  businessName: "Talleres Markos",
  businessTagline: "Taller mecánico multimarca en Valladolid",
  niche: "Taller mecánico multimarca",
  city: "Valladolid",
  neighborhood: "Valladolid (47012)",
  neighborhoodShort: "Valladolid",
  foundedYear: 47012,
  experienceLabel: "Taller de confianza en Valladolid",

  heroHeadlineLines: [
    "Mecánica multimarca",
    "de confianza en Valladolid.",
  ],
  subheadline:
    "Taller independiente multimarca en C. Andarríos, 2 (Valladolid). Atención rápida, trato cercano, presupuesto previo sin sorpresas y soluciones definitivas para tu vehículo.",
  primaryCtaLabel: "Pedir cita por WhatsApp",

  phoneDisplay: "+34 657 71 00 57",
  phoneShort: "657 71 00 57",
  phoneHref: "tel:+34657710057",
  whatsappNumber: "34657710057",
  whatsappMessage:
    "Hola, me gustaría pedir cita en Talleres Markos para revisar mi coche. ¿Qué disponibilidad tenéis?",

  address: "C. Andarríos, 2, 47012 Valladolid",
  addressShort: "C. Andarríos, 2 · 47012 Valladolid",
  coordinatesLabel: "47012 · Valladolid",
  openingHours: [
    {
      days: "Lunes a viernes",
      hours: "09:00 – 14:00 y 15:00 – 18:30",
    },
    {
      days: "Sábados y domingos",
      hours: "Cerrado",
    },
  ],

  googleRating: "4,9",
  reviewCount: 50,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Talleres+Markos+Calle+Andarrios+2+47012+Valladolid",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Talleres+Markos,+Calle+Andarrios+2,+47012+Valladolid&output=embed",

  marqueeItems: [
    "Volkswagen",
    "Audi",
    "BMW",
    "SEAT",
    "Mercedes-Benz",
    "Peugeot",
    "Renault",
    "Bosch",
    "Brembo",
    "Mann-Filter",
    "Diagnosis multimarca",
    "Recambios de primeras marcas",
  ],

  services: [
    {
      index: "01",
      title: "Mecánica general multimarca",
      description:
        "Reparaciones de motor, distribución, suspensión y mecánica integral para turismos y furgonetas de todas las marcas.",
      specTag: "MULTIMARCA · GARANTÍA",
      icon: "wrench",
      bookingPreset: "Revisión",
    },
    {
      index: "02",
      title: "Revisión Pre-ITV",
      description:
        "Comprobación completa de emisiones, alumbrado, holguras, frenada y seguridad para pasar la ITV a la primera.",
      specTag: "CONTROL DE PUNTOS CLAVE",
      icon: "shield-check",
      bookingPreset: "Pre-ITV",
    },
    {
      index: "03",
      title: "Cambio de aceite y filtros",
      description:
        "Lubricantes homologados y filtros de primeras marcas para proteger el motor y alargar la vida útil del vehículo.",
      specTag: "ACEITE HOMOLOGADO",
      icon: "droplets",
      bookingPreset: "Revisión",
    },
    {
      index: "04",
      title: "Frenos y embrague",
      description:
        "Sustitución de pastillas, discos, líquido de frenos y kits de embrague con ajuste preciso y recambios de primera calidad.",
      specTag: "SEGURIDAD Y TRANSMISIÓN",
      icon: "disc",
      bookingPreset: "Frenos",
    },
    {
      index: "05",
      title: "Diagnosis electrónica avanzada",
      description:
        "Lectura avanzada de centralitas, localización exacta de averías eléctricas o de inyección y borrado tras reparación real.",
      specTag: "DIAGNOSIS MULTIMARCA",
      icon: "cpu",
      bookingPreset: "Diagnosis",
    },
    {
      index: "06",
      title: "Puesta a punto y mantenimiento",
      description:
        "Revisiones periódicas, niveles, baterías, correas y preparación completa para viajes y uso diario sin imprevistos.",
      specTag: "MANTENIMIENTO PREVENTIVO",
      icon: "gauge",
      bookingPreset: "Avería",
    },
  ],

  bookingServices: ["Pre-ITV", "Revisión", "Avería", "Frenos", "Diagnosis"],

  bookingSlots: [
    {
      id: "manana",
      label: "Mañana",
      hoursHint: "09:00 – 14:00",
    },
    {
      id: "tarde",
      label: "Tarde",
      hoursHint: "15:00 – 18:30",
    },
  ],

  differentiators: [
    {
      title: "4,9★ en Google con 50 reseñas",
      detail:
        "Conductores de Valladolid destacan nuestra rapidez para atender urgencias y la claridad en cada reparación.",
    },
    {
      title: "Atención ágil y resolutiva",
      detail:
        "Buscamos hueco incluso en jornadas de alta carga para diagnosticar tu avería cuanto antes.",
    },
    {
      title: "Presupuesto previo sin sorpresas",
      detail:
        "Te explicamos la avería con claridad y acordamos el importe antes de tocar una sola pieza.",
    },
    {
      title: "Trato cercano y de confianza",
      detail:
        "Atención directa en C. Andarríos, 2 con recambios de primeras marcas y garantía real.",
    },
  ],

  processSteps: [
    {
      number: "01",
      title: "Diagnóstico claro",
      summary: "Comprobación directa sin rodeos ni piezas cambiadas al azar.",
      detail:
        "Escuchamos lo que notas al volante, conectamos equipo de diagnosis avanzada si hace falta y revisamos el origen exacto del fallo.",
    },
    {
      number: "02",
      title: "Presupuesto previo sin sorpresas",
      summary: "Explicación transparente y precio cerrado antes de reparar.",
      detail:
        "Te llamamos o escribimos por WhatsApp con el desglose real de mano de obra y recambios. Solo empezamos cuando nos das el visto bueno.",
    },
    {
      number: "03",
      title: "Entrega puntual",
      summary: "Vehículo listo en el plazo acordado y con control final.",
      detail:
        "Verificamos niveles, aprietes y prueba final para que salgas de nuestro taller en C. Andarríos con total tranquilidad.",
    },
  ],

  reviews: [
    {
      author: "Luiz Lopez",
      initials: "LL",
      rating: 5,
      dateLabel: "Reseña en Google",
      serviceTag: "Avería y reparación rápida",
      text: "Fui ayer con un problema en el coche y, a pesar de tener mucha carga de trabajo, me hicieron un hueco para mirarlo hoy. Rápidos, amables y resolutivos. Muy agradecido",
    },
    {
      author: "Luka Bejanelli",
      initials: "LB",
      rating: 5,
      dateLabel: "Reseña en Google",
      serviceTag: "Diagnosis y mecánica",
      text: "Menudos máquinas tenía un problema que me llevaba de cabeza y me lo solucionaron volando Trato de 10 súper majos y de total confianza gracias",
    },
  ],

  images: {
    hero: {
      src: "./images/talleres-markos-facade.jpg",
      alt: "Fachada y entrada de Talleres Markos en C. Andarríos, 2, Valladolid",
      recommendedSize: "1600 × 900 px (16:9)",
      unsplashQuery: "clean european auto mechanic workshop engine bay overhead",
      label: "Fachada de Talleres Markos",
    },
    workshopDetail: {
      src: "./images/talleres-markos-interior.jpg",
      alt: "Interior del taller mecánico Talleres Markos con zona de elevador en Valladolid",
      recommendedSize: "1200 × 900 px (4:3)",
      unsplashQuery: "car brake disc rotor mechanic workshop close up",
      label: "Zona de boxes y elevador",
    },
  },

  legal: {
    legalEntity: "Talleres Markos",
    nifPlaceholder: "B-XXXXXXXX",
    emailPlaceholder: "contacto@talleresmarkos.es",
  },
};
