import { FiActivity, FiBriefcase, FiCalendar, FiCode, FiLayout, FiMonitor, FiPenTool } from "react-icons/fi";

export const projects = [
  {
    title: "Smile Dental",
    details: [
      { label: "Landing page", icon: FiLayout },
      { label: "Diseño y desarrollo", icon: FiCode },
      { label: "2025", icon: FiCalendar },
    ],
    image: {
      src: "/images/studio.jpg",
      alt: "Espacio luminoso de trabajo, imagen de referencia",
      width: "1000",
      height: "750",
      loading: "lazy",
    },
    featured: true,
  },
  {
    title: "Hospital Florencia",
    details: [
      { label: "Sistema web", icon: FiMonitor },
      { label: "Gestión hospitalaria", icon: FiActivity },
      { label: "2026", icon: FiCalendar },
    ],
    image: {
      src: "/images/laptop.jpg",
      alt: "Laptop, imagen de referencia para un sistema web",
      width: "900",
      height: "900",
      loading: "lazy",
    },
    featured: false,
  },
  {
    title: "MW Trazo",
    details: [
      { label: "Sitio corporativo", icon: FiBriefcase },
      { label: "Identidad digital", icon: FiPenTool },
      { label: "2023", icon: FiCalendar },
    ],
    image: {
      src: "/images/architecture.jpg",
      alt: "Arquitectura contemporánea, imagen de referencia",
      width: "900",
      height: "900",
      loading: "lazy",
    },
    featured: false,
  },
] as const;
export type Project = (typeof projects)[number];
