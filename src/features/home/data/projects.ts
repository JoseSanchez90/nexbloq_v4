import {
  FiActivity,
  FiBriefcase,
  FiCalendar,
  FiCode,
  FiLayout,
  FiMessageCircle,
  FiMonitor,
  FiPenTool,
  FiShoppingBag,
} from "react-icons/fi";
import type { IconType } from "react-icons";

export type Project = {
  title: string;
  details: { label: string; icon: IconType }[];
  gallery: {
    src: string;
    alt: string;
    label: string;
    width: number;
    height: number;
  }[];
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Smile Dental",
    details: [
      { label: "Landing page", icon: FiLayout },
      { label: "Diseño y desarrollo", icon: FiCode },
      { label: "2025", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/smile-dental/01.webp",
        alt: "Portada de Smile Dental con una paciente sonriendo",
        label: "Portada",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/smile-dental/02.webp",
        alt: "Tarjetas de servicios dentales de Smile Dental",
        label: "Servicios",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/smile-dental/03.webp",
        alt: "Presentación de la clínica Smile Dental",
        label: "La clínica",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/smile-dental/04.webp",
        alt: "Equipo de profesionales de Smile Dental",
        label: "Equipo",
        width: 1364,
        height: 900,
      },
    ],
    demo: "https://clinicasmiledental.vercel.app/",
  },
  {
    title: "Hospital Florencia",
    details: [
      { label: "Sistema web", icon: FiMonitor },
      { label: "Gestión hospitalaria", icon: FiActivity },
      { label: "2026", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/hospital-florencia/01.webp",
        alt: "Panel principal del sistema de Hospital Florencia",
        label: "Dashboard",
        width: 1366,
        height: 768,
      },
      {
        src: "/projects/hospital-florencia/02.webp",
        alt: "Vista de expedientes del sistema de Hospital Florencia",
        label: "Expedientes",
        width: 1366,
        height: 768,
      },
      {
        src: "/projects/hospital-florencia/03.webp",
        alt: "Vista de citas del sistema de Hospital Florencia",
        label: "Citas",
        width: 1366,
        height: 768,
      },
      {
        src: "/projects/hospital-florencia/04.webp",
        alt: "Vista de doctores del sistema de Hospital Florencia",
        label: "Doctores",
        width: 1366,
        height: 768,
      },
    ],
    demo: "https://florencia-panel.vercel.app/",
  },
  {
    title: "MW Trazo",
    details: [
      { label: "Sitio corporativo", icon: FiBriefcase },
      { label: "Identidad digital", icon: FiPenTool },
      { label: "2023", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/mw-trazo/01.webp",
        alt: "Portada del sitio web de MW Trazo",
        label: "Portada",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/mw-trazo/02.webp",
        alt: "Servicios de saneamiento de propiedades de MW Trazo",
        label: "Servicios",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/mw-trazo/03.webp",
        alt: "Presentación de casos realizados por MW Trazo",
        label: "Casos",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/mw-trazo/04.webp",
        alt: "Galería de inmuebles de MW Trazo",
        label: "Galería",
        width: 1364,
        height: 900,
      },
    ],
    demo: "https://mwtrazo.vercel.app/",
  },
  {
    title: "Bearys",
    details: [
      { label: "E-commerce", icon: FiShoppingBag },
      { label: "Pedidos por WhatsApp", icon: FiMessageCircle },
      { label: "2026", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/bearys/01.webp",
        alt: "Portada de Bearys con personajes tejidos",
        label: "Portada",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/bearys/02.webp",
        alt: "Productos destacados de la tienda Bearys",
        label: "Destacados",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/bearys/03.webp",
        alt: "Colección de productos tejidos de Bearys",
        label: "Colección",
        width: 1364,
        height: 900,
      },
      {
        src: "/projects/bearys/04.webp",
        alt: "Catálogo de amigurumis de Bearys",
        label: "Catálogo",
        width: 1364,
        height: 900,
      },
    ],
    demo: "https://bearys.vercel.app/",
  },
];
