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
  fullResolution?: boolean;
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
    fullResolution: true,
    details: [
      { label: "Landing page", icon: FiLayout },
      { label: "Diseño y desarrollo", icon: FiCode },
      { label: "2025", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/smile-dental/01.png",
        alt: "Portada de Smile Dental con una paciente sonriendo",
        label: "Portada",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/smile-dental/02.png",
        alt: "Sección Acerca de nosotros de Smile Dental con fotografías de la clínica",
        label: "Acerca de nosotros",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/smile-dental/03.png",
        alt: "Página de servicios dentales de Smile Dental",
        label: "Servicios dentales",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/smile-dental/04.png",
        alt: "Página de preguntas frecuentes de Smile Dental",
        label: "Preguntas frecuentes",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/smile-dental/05.png",
        alt: "Formulario de contacto y preguntas previas a la visita en Smile Dental",
        label: "Contáctanos",
        width: 1344,
        height: 756,
      },
    ],
    demo: "https://clinicasmiledental.vercel.app/",
  },
  {
    title: "Hospital Florencia",
    fullResolution: true,
    details: [
      { label: "Sistema web", icon: FiMonitor },
      { label: "Gestión hospitalaria", icon: FiActivity },
      { label: "2026", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/hospital-florencia/01.png",
        alt: "Panel principal del sistema de Hospital Florencia",
        label: "Dashboard",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/hospital-florencia/02.png",
        alt: "Vista de expedientes del sistema de Hospital Florencia",
        label: "Expedientes",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/hospital-florencia/03.png",
        alt: "Formulario para registrar una visita en Hospital Florencia",
        label: "Registrar visita",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/hospital-florencia/04.png",
        alt: "Indicadores de gestión de Hospital Florencia",
        label: "Indicadores",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/hospital-florencia/05.png",
        alt: "Pantalla de inicio de sesión de Hospital Florencia sin credenciales visibles",
        label: "Inicio de sesión",
        width: 1672,
        height: 941,
      },
    ],
    demo: "https://florencia-panel.vercel.app/",
  },
  {
    title: "MW Trazo",
    fullResolution: true,
    details: [
      { label: "Sitio corporativo", icon: FiBriefcase },
      { label: "Identidad digital", icon: FiPenTool },
      { label: "2023", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/mw-trazo/01.png",
        alt: "Portada de MW Trazo sobre seguridad jurídica para tu propiedad",
        label: "Portada",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/mw-trazo/02.png",
        alt: "Sección Nosotros de MW Trazo sobre saneamiento físico legal",
        label: "Nosotros",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/mw-trazo/03.png",
        alt: "Proyectos y casos de éxito de MW Trazo",
        label: "Casos de éxito",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/mw-trazo/04.png",
        alt: "Preguntas frecuentes sobre los servicios de MW Trazo",
        label: "Preguntas frecuentes",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/mw-trazo/05.png",
        alt: "Formulario de contacto de MW Trazo para solicitar una evaluación gratuita",
        label: "Contáctanos",
        width: 1344,
        height: 756,
      },
    ],
    demo: "https://mwtrazo.vercel.app/",
  },
  {
    title: "Bearys",
    fullResolution: true,
    details: [
      { label: "E-commerce", icon: FiShoppingBag },
      { label: "Pedidos por WhatsApp", icon: FiMessageCircle },
      { label: "2026", icon: FiCalendar },
    ],
    gallery: [
      {
        src: "/projects/bearys/01.png",
        alt: "Portada de Bearys con amigurumis en una habitación infantil",
        label: "Portada",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/bearys/02.png",
        alt: "Productos del mes de Bearys con ocho amigurumis",
        label: "Productos del mes",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/bearys/03.png",
        alt: "Colección de amigurumis de Bearys con filtros y catálogo",
        label: "Colección",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/bearys/04.png",
        alt: "Promoción 2 por 1 de amigurumis en Bearys",
        label: "Promociones",
        width: 1344,
        height: 756,
      },
      {
        src: "/projects/bearys/05.png",
        alt: "Carrito de compras de Bearys con cinco productos",
        label: "Carrito",
        width: 1344,
        height: 756,
      },
    ],
    demo: "https://bearys.vercel.app/",
  },
];
