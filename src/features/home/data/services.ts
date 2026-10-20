import {
  LuBuilding2,
  LuGlobe,
  LuPaintbrush,
  LuPanelTop,
  LuPanelsTopLeft,
  LuWrench,
} from "react-icons/lu";

export const services = [
  {
    icon: LuPanelTop,
    iconClassName: "size-6",
    title: "Landing pages",
    text: "Páginas enfocadas en presentar una oferta con claridad y convertir visitas en consultas, registros o ventas.",
    image: "/images/services/landing.webp",
    imageAlt: "Ejemplo de landing page adaptable en computadora, tableta y móvil",
  },
  {
    icon: LuBuilding2,
    iconClassName: "size-6",
    title: "Sitios corporativos",
    text: "Presencias digitales completas para comunicar la propuesta, los servicios y la confianza de una empresa.",
    image: "/images/services/corporativo.webp",
    imageAlt: "Sitio corporativo mostrado en computadora, portátil y tableta",
  },
  {
    icon: LuPaintbrush,
    iconClassName: "size-6",
    title: "Rediseño UX/UI",
    text: "Revisión y mejora de interfaces existentes para hacerlas más claras, actuales, rápidas y fáciles de utilizar.",
    image: "/images/services/rediseno.webp",
    imageAlt: "Proceso de rediseño UX/UI con prototipos y pantallas",
  },
  {
    icon: LuPanelsTopLeft,
    iconClassName: "size-6",
    title: "Sistemas web",
    text: "Herramientas digitales a medida para centralizar información, organizar tareas y simplificar procesos internos.",
    image: "/images/services/sistemasweb.webp",
    imageAlt: "Sistema web con paneles de datos y flujos de trabajo",
  },
  {
    icon: LuWrench,
    iconClassName: "size-6",
    title: "Mantenimiento",
    text: "Acompañamiento técnico para mantener el sitio actualizado, estable, seguro y preparado para seguir creciendo.",
    image: "/images/services/mantenimiento.webp",
    imageAlt: "Revisión de mantenimiento y rendimiento de un sitio web",
  },
  {
    icon: LuGlobe,
    iconClassName: "size-6",
    title: "Dominio, hosting y correo",
    text: "Configuración de la infraestructura esencial para publicar el proyecto y operar con una presencia profesional.",
    image: "/images/services/dominio.webp",
    imageAlt: "Configuración de dominio, hosting y correo profesional",
  },
] as const;
