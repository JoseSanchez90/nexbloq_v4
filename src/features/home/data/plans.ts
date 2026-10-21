export const plans = [
  {
    name: "Landing page",
    subtitle: "Tu idea, lista para presentarse.",
    features: [
      "Contenido estratégico",
      "Diseño personalizado",
      "Adaptación a dispositivos",
      "Enfoque en conversión",
      "Contacto directo",
    ],
  },
  {
    name: "Sitio corporativo",
    subtitle: "Una presencia digital completa.",
    features: [
      "Arquitectura web",
      "Identidad digital",
      "Diseño responsive",
      "SEO técnico",
      "Presentación de servicios",
    ],
  },
  {
    name: "Sistema web",
    subtitle: "Una solución para tus procesos.",
    features: [
      "Registro e inicio de sesión",
      "Roles y permisos",
      "Tablero de control",
      "Organización de información",
      "Automatización de procesos",
    ],
  },
] as const;

export type Plan = (typeof plans)[number];
