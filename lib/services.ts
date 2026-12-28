import { MARKETING_TYPES } from "./ad-plan.ts";
import { FINANCE_TYPES } from "./break-even.ts";
import type { NeedSide } from "./brief.ts";
import { SYSTEM_TYPES } from "./manual-tasks.ts";
import { SEO_TYPES } from "./search-result.ts";
import type { ServiceOption } from "./service-option.ts";
import { WEB_PAGE_TYPES } from "./web-parts.ts";

export type ServiceId = "web" | "sistemas" | "presencia" | "finanzas" | "marketing";

export type Service = {
  id: ServiceId;
  path: `/${string}`;
  name: string;
  /** Define el color de la página: azul para código, pomelo para negocio. */
  side: NeedSide;
  /** Título y descripción para los buscadores. */
  title: string;
  description: string;
  options: readonly ServiceOption[];
};

/** Servicios con página propia. De acá salen los metadatos, el sitemap y los enlaces. */
export const SERVICES: Record<ServiceId, Service> = {
  web: {
    id: "web",
    path: "/desarrollo-web",
    name: "Desarrollo web",
    side: "codigo",
    title: "Diseño de páginas web en Resistencia, Chaco | CodeBalance",
    description:
      "Landing pages, sitios, tiendas online y desarrollos a medida. Marcá qué tiene que tener tu página y pedí presupuesto. Desde Resistencia, para todo el mundo.",
    options: WEB_PAGE_TYPES,
  },
  sistemas: {
    id: "sistemas",
    path: "/sistemas-de-gestion",
    name: "Sistemas y automatización",
    side: "codigo",
    title: "Sistemas de gestión a medida en Resistencia | CodeBalance",
    description:
      "Sistemas de gestión, automatizaciones y bases de datos a medida. Calculá cuántas horas por mes se te van a mano y pedí presupuesto. Desde Resistencia, Chaco.",
    options: SYSTEM_TYPES,
  },
  presencia: {
    id: "presencia",
    path: "/posicionamiento-seo",
    name: "SEO y presencia digital",
    side: "negocio",
    title: "Posicionamiento SEO en Resistencia, Chaco | CodeBalance",
    description:
      "SEO técnico, contenido y diseño para que te encuentren en Google. Mirá cómo se vería tu resultado y pedí presupuesto. Desde Resistencia, para todo el mundo.",
    options: SEO_TYPES,
  },
  finanzas: {
    id: "finanzas",
    path: "/estrategia-financiera",
    name: "Estrategia financiera",
    side: "negocio",
    title: "Finanzas para negocios en Resistencia, Chaco | CodeBalance",
    description:
      "Precios, costos, proyecciones e impuestos con una contadora. Calculá cuántas ventas necesitás para cubrir los gastos. Desde Resistencia, para todo el mundo.",
    options: FINANCE_TYPES,
  },
  marketing: {
    id: "marketing",
    path: "/marketing-digital",
    name: "Marketing",
    side: "negocio",
    title: "Marketing digital en Resistencia, Chaco | CodeBalance",
    description:
      "Publicidad digital y posicionamiento de marca. Armá un anuncio de muestra, mirá qué mediríamos y pedí presupuesto. Desde Resistencia, para todo el mundo.",
    options: MARKETING_TYPES,
  },
};

export const SERVICE_LIST: readonly Service[] = Object.values(SERVICES);
