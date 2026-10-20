export type ServicePage = {
  slug: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  lead: string;
  usefulFor: string;
  scope: readonly string[];
  process: readonly string[];
  related: readonly string[];
};

export const servicePages: readonly ServicePage[] = [
  {
    slug: "landing-pages",
    label: "Landing pages",
    title: "Diseño de landing pages en Lima",
    description: "Landing pages para presentar una oferta con claridad y facilitar consultas, registros o ventas. Diseño y desarrollo web desde Lima, Perú.",
    image: "/images/services/landing.webp",
    imageAlt: "Landing page presentada en pantallas de escritorio, portátil y tableta",
    lead: "Una landing page concentra la atención en una propuesta concreta. Ordenamos el mensaje, los beneficios y la llamada a la acción para que cada visita entienda qué ofreces y cómo contactarte.",
    usefulFor: "Es útil cuando necesitas lanzar un servicio, validar una idea, recibir solicitudes o dirigir el tráfico de una campaña a una página específica. El contenido, la estructura y el formulario se diseñan alrededor de esa única acción.",
    scope: ["Definición del objetivo y del mensaje principal.", "Diseño adaptable a móviles y computadoras.", "Secciones de beneficios, prueba de confianza y contacto según el proyecto.", "Implementación y revisión del funcionamiento antes de publicar."],
    process: ["Aclaramos a quién va dirigida la oferta y qué acción esperas.", "Organizamos contenido y jerarquía visual para facilitar la lectura.", "Diseñamos, desarrollamos y revisamos la página en diferentes tamaños de pantalla."],
    related: ["sitios-corporativos", "redisenio-web"],
  },
  {
    slug: "sitios-corporativos",
    label: "Sitios corporativos",
    title: "Diseño de páginas web para empresas",
    description: "Sitios web corporativos para comunicar servicios, presentar tu empresa y facilitar el contacto. Diseño y desarrollo desde Lima, Perú.",
    image: "/images/services/corporativo.webp",
    imageAlt: "Sitio corporativo visualizado en computadora, portátil y tableta",
    lead: "Una página corporativa reúne la información que una persona necesita para conocer tu empresa y tomar contacto. Diseñamos una estructura clara para explicar lo que haces, a quién ayudas y cómo empezar una conversación.",
    usefulFor: "Conviene cuando tu negocio tiene varios servicios, necesita una presencia profesional propia o quiere dejar de depender únicamente de redes sociales. Cada sección cumple una función: presentar la propuesta, ampliar detalles y resolver dudas frecuentes.",
    scope: ["Arquitectura de páginas y navegación comprensible.", "Diseño alineado con la identidad visual del negocio.", "Desarrollo adaptable y contenido organizado por servicio.", "Rutas de contacto visibles y revisión técnica antes del lanzamiento."],
    process: ["Revisamos servicios, público y contenido disponible.", "Definimos qué información necesita cada página y cómo se conecta.", "Diseñamos, desarrollamos y comprobamos la navegación en móvil y escritorio."],
    related: ["landing-pages", "redisenio-web"],
  },
  {
    slug: "sistemas-web",
    label: "Sistemas web",
    title: "Desarrollo de sistemas web a medida",
    description: "Sistemas web a medida para organizar información, tareas y procesos internos de empresas. Conoce el enfoque de desarrollo de Nexbloq.",
    image: "/images/services/sistemasweb.webp",
    imageAlt: "Paneles de un sistema web con información y flujos de trabajo",
    lead: "Cuando una hoja de cálculo o varias herramientas aisladas ya no alcanzan, un sistema web puede reunir datos y tareas en un flujo de trabajo coherente. El punto de partida es comprender el proceso que necesitas resolver.",
    usefulFor: "Este servicio se orienta a procesos internos que requieren registrar información, consultar estados o coordinar actividades. El alcance se define según los usuarios, los datos y las reglas reales de tu operación; no hay una solución única para todas las empresas.",
    scope: ["Levantamiento de necesidades y definición del alcance.", "Diseño de pantallas y recorridos de usuarios.", "Desarrollo de funcionalidades acordadas para el proceso.", "Pruebas de los flujos principales y preparación de la entrega."],
    process: ["Identificamos el problema, los roles y la información involucrada.", "Priorizamos los flujos que aportan valor y diseñamos su interacción.", "Desarrollamos, probamos y ajustamos el sistema conforme al alcance definido."],
    related: ["sitios-corporativos", "mantenimiento-web"],
  },
  {
    slug: "redisenio-web",
    label: "Rediseño UX/UI",
    title: "Rediseño de páginas web y experiencia UX/UI",
    description: "Rediseñamos sitios e interfaces existentes para mejorar claridad, navegación y adaptación a dispositivos. Servicio de Nexbloq desde Lima.",
    image: "/images/services/rediseno.webp",
    imageAlt: "Trabajo de rediseño de interfaz con prototipos y pantallas",
    lead: "Rediseñar no consiste solo en cambiar colores. Revisamos cómo se entiende el contenido, cómo se encuentra lo importante y dónde aparecen obstáculos al navegar o contactar.",
    usefulFor: "Tiene sentido si tu web actual ya no representa al negocio, dificulta el uso en móviles o es difícil de mantener. Primero identificamos qué conviene conservar, corregir o reorganizar; luego definimos el alcance del nuevo diseño.",
    scope: ["Revisión de la estructura y de los recorridos actuales.", "Propuesta de jerarquía de contenido e interfaz.", "Diseño adaptable y desarrollo de los cambios acordados.", "Comprobación de navegación y lectura en varios dispositivos."],
    process: ["Diagnosticamos los problemas y objetivos de la web existente.", "Proponemos una estructura y un lenguaje visual más claros.", "Implementamos y comprobamos el rediseño antes de su publicación."],
    related: ["sitios-corporativos", "landing-pages"],
  },
  {
    slug: "mantenimiento-web",
    label: "Mantenimiento web",
    title: "Mantenimiento de páginas web",
    description: "Acompañamiento técnico para actualizar, revisar y mantener estable tu sitio web. Define con Nexbloq un alcance según tus necesidades.",
    image: "/images/services/mantenimiento.webp",
    imageAlt: "Revisión de rendimiento y mantenimiento de un sitio web",
    lead: "Publicar una página es el inicio de su vida útil. Con el tiempo cambian contenidos, dependencias y necesidades del negocio. El mantenimiento permite atender esos cambios de forma ordenada.",
    usefulFor: "Es relevante para sitios que necesitan actualizaciones frecuentes o soporte técnico después del lanzamiento. El trabajo específico depende de la tecnología, el estado actual y el nivel de acompañamiento que se acuerde.",
    scope: ["Revisión del estado del sitio y prioridades.", "Actualizaciones y correcciones dentro del alcance acordado.", "Comprobación de funcionamiento tras cada cambio.", "Recomendaciones para futuras mejoras cuando corresponda."],
    process: ["Evaluamos la web actual y las necesidades de soporte.", "Acordamos tareas, frecuencia y responsabilidades.", "Realizamos los cambios y verificamos su resultado."],
    related: ["redisenio-web", "sistemas-web"],
  },
] as const;

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
