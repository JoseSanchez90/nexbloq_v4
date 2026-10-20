export const testimonials = [
  [
    "María T.",
    "Plataforma de logística",
    "El proceso fue ordenado desde la primera conversación. Cada decisión tenía una razón y siempre supe en qué etapa se encontraba el proyecto.",
  ],
  [
    "Alexis T.",
    "Sitio web corporativo",
    "Nexbloq entendió lo que necesitaba el negocio y lo convirtió en una experiencia clara, moderna y mucho más fácil de presentar.",
  ],
  [
    "Carlos R.",
    "Gestión de buses",
    "La comunicación directa hizo una gran diferencia. Las ideas se transformaron rápidamente en una solución coherente y bien ejecutada.",
  ],
] as const;

export type Testimonial = (typeof testimonials)[number];
