export interface Project {
  id: string;
  title: string;
  description: { es: string; en: string };
  tags: string[];
  demo?: string;
  repo?: string;
  image?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "dislion",
    title: "DISLION — Catálogo Web",
    description: {
      es: "Plataforma de catálogo web con panel de control personalizado. El cliente puede gestionar sus productos, editar información de contacto y administrar el carrusel de imágenes sin conocimientos técnicos.",
      en: "Web catalog platform with a custom control panel. The client can manage products, edit contact information, and administer the image carousel without technical knowledge.",
    },
    tags: ["JavaScript", "Node.js", "Express", "MySQL", "Bootstrap 5"],
    demo: "https://dislion.com",
    featured: true,
  },
  {
    id: "tres-joyeria",
    title: "Tres Joyería — Catálogo Web",
    description: {
      es: "Catálogo web para joyería con panel de administración que permite al negocio actualizar su catálogo de productos, imágenes de carrusel e información de contacto de forma autónoma.",
      en: "Web catalog for a jewelry store with an admin panel that allows the business to independently update its product catalog, carousel images, and contact information.",
    },
    tags: ["JavaScript", "Node.js", "Express", "MySQL", "Bootstrap 5"],
    demo: "https://tresjoyeria.com",
    featured: true,
  },
  {
    id: "inversiones-eu-automation",
    title: "Automatización de Facturación — Inversiones EU",
    description: {
      es: "Plataforma web para gestión de órdenes de trabajo y cotizaciones, con flujo automatizado en n8n que detecta autorizaciones de pago en el correo corporativo y genera la factura electrónica en Siigo automáticamente.",
      en: "Web platform for managing work orders and quotes, with an n8n automated flow that detects payment authorizations in the corporate inbox and automatically generates electronic invoices in Siigo.",
    },
    tags: ["n8n", "Siigo API", "REST APIs", "React", "Express", "JavaScript"],
    featured: true,
  },
];
