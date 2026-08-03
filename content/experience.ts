export interface Experience {
  id: string;
  company: string;
  role: { es: string; en: string };
  period: { start: string; end?: string };
  achievements: { es: string[]; en: string[] };
  tech: string[];
}

export const experience: Experience[] = [
  {
    id: "sixteam",
    company: "Sixteam",
    role: {
      es: "Desarrollador Full-Stack",
      en: "Full-Stack Developer",
    },
    period: { start: "2026-05" },
    achievements: {
      es: [
        "Desarrollo de proyectos de software que recibe la empresa, asumiendo su implementación de principio a fin.",
        "Adaptación del stack tecnológico a las necesidades de cada proyecto, cumpliendo estándares de calidad y los tiempos acordados con el cliente.",
        "Despliegue y mantenimiento de aplicaciones en VPS con Docker y Nginx, gestionando dominios, certificados SSL y monitoreo de servicios en producción.",
      ],
      en: [
        "Development of software projects received by the company, taking ownership of their implementation from start to finish.",
        "Adapting the tech stack to each project's requirements, meeting quality standards and agreed client timelines.",
        "Deployment and maintenance of applications on VPS with Docker and Nginx, managing domains, SSL certificates, and production service monitoring.",
      ],
    },
    tech: ["React", "Next.js", "Node.js", "Express", "NestJS", "MySQL", "PostgreSQL", "Docker", "Nginx", "VPS"],
  },
  {
    id: "inversiones-eu",
    company: "Inversiones EU",
    role: {
      es: "Desarrollador Full-Stack — Freelance",
      en: "Full-Stack Developer — Freelance",
    },
    period: { start: "2026-05", end: "2026-06" },
    achievements: {
      es: [
        "Desarrollé una plataforma web para la generación y gestión de órdenes de trabajo y cotizaciones, digitalizando un proceso que se llevaba de forma manual.",
        "Implementé un flujo en n8n que escanea el correo corporativo, detecta las autorizaciones de pago enviadas por los clientes y extrae los datos necesarios para facturar.",
        "Integré la API de Siigo para emitir la factura electrónica automáticamente a partir de esas autorizaciones, cerrando el ciclo de cotización, orden de trabajo, autorización y factura sin intervención manual.",
      ],
      en: [
        "Built a web platform for generating and managing work orders and quotes, digitalizing a process previously done manually.",
        "Implemented an n8n flow that scans the corporate inbox, detects payment authorizations sent by clients, and extracts the data needed for billing.",
        "Integrated the Siigo API to automatically issue electronic invoices from those authorizations, closing the full cycle — quote, work order, authorization, and invoice — without manual intervention.",
      ],
    },
    tech: ["React", "Express", "n8n", "Siigo API", "REST APIs", "JavaScript"],
  },
  {
    id: "dislion",
    company: "DISLION",
    role: {
      es: "Desarrollador Full-Stack — Freelance",
      en: "Full-Stack Developer — Freelance",
    },
    period: { start: "2025-12", end: "2026-02" },
    achievements: {
      es: [
        "Creación de una aplicación de catálogo web con arquitectura modular en JavaScript, con panel de control para gestión de productos e imágenes.",
        "Desarrollo de rutas de API RESTful y optimización de la interfaz de usuario para una experiencia fluida en mobile y desktop.",
        "Implementación de módulo de carrusel de imágenes y editor de información de contacto manejado por el propio cliente.",
      ],
      en: [
        "Built a web catalog application with modular JavaScript architecture, including a control panel for product and image management.",
        "Developed RESTful API routes and optimized the user interface for a smooth experience on mobile and desktop.",
        "Implemented an image carousel module and a contact information editor managed directly by the client.",
      ],
    },
    tech: ["JavaScript", "Node.js", "Express", "MySQL", "Bootstrap 5"],
  },
  {
    id: "tres-joyeria",
    company: "Tres Joyería",
    role: {
      es: "Desarrollador Full-Stack — Freelance",
      en: "Full-Stack Developer — Freelance",
    },
    period: { start: "2026-05", end: "2026-05" },
    achievements: {
      es: [
        "Desarrollo de catálogo web con panel de administración que permite al negocio actualizar de forma autónoma sus productos, imágenes de carrusel e información de contacto.",
        "Diseño de una interfaz responsiva orientada a dispositivos móviles, mejorando la presentación digital del negocio.",
      ],
      en: [
        "Developed a web catalog with an admin panel that allows the business to independently update its products, carousel images, and contact information.",
        "Designed a mobile-first responsive interface, improving the business's digital presentation.",
      ],
    },
    tech: ["JavaScript", "Node.js", "Express", "MySQL", "Bootstrap 5"],
  },
  {
    id: "tecno-fuego",
    company: "Tecno Fuego",
    role: {
      es: "Desarrollador Full-Stack",
      en: "Full-Stack Developer",
    },
    period: { start: "2025-09", end: "2026-03" },
    achievements: {
      es: [
        "Digitalización de procesos internos mediante una plataforma web personalizada, eliminando flujos manuales y mejorando la eficiencia operativa.",
        "Integración técnica exitosa con el software de Gestión Humana y el ERP de la empresa, unificando la información entre sistemas.",
        "Despliegue de proyectos en Google Cloud.",
      ],
      en: [
        "Digitized internal processes through a custom web platform, eliminating manual workflows and improving operational efficiency.",
        "Successfully integrated the platform with the company's HR management software and ERP, unifying data across systems.",
        "Deployed projects on Google Cloud.",
      ],
    },
    tech: ["React", "Node.js", "NestJS", "MySQL", "REST APIs", "JavaScript", "Google Cloud"],
  },
];
