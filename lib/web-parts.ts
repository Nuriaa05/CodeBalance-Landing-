import { joinList } from "./brief.ts";
import { MESSAGE_GREETING, MESSAGE_REQUEST, findOption, type ServiceOption } from "./service-option.ts";

export type WebPartId = "secciones" | "catalogo" | "pagos" | "turnos" | "usuarios" | "whatsapp";
export type WebPageTypeId = "landing" | "multipage" | "tienda" | "medida";

/** Partes que se le pueden sumar a la página de muestra. */
export const WEB_PARTS: readonly { id: WebPartId; label: string; phrase: string }[] = [
  { id: "secciones", label: "Varias secciones", phrase: "varias secciones" },
  { id: "catalogo", label: "Catálogo", phrase: "un catálogo" },
  { id: "pagos", label: "Cobro online", phrase: "cobro online" },
  { id: "turnos", label: "Turnos", phrase: "turnos" },
  { id: "usuarios", label: "Acceso para clientes", phrase: "acceso para clientes" },
  { id: "whatsapp", label: "Botón de WhatsApp", phrase: "botón de WhatsApp" },
];

export type WebPageType = ServiceOption<WebPageTypeId>;

export const WEB_PAGE_TYPES: readonly WebPageType[] = [
  {
    id: "landing",
    name: "Landing page",
    phrase: "una landing page",
    description: "Una sola página que presenta tu producto o servicio y lleva a una acción concreta.",
    fit: "Vendés algo puntual, o vas a hacer publicidad y querés que cada visita termine en una consulta.",
    reason: "Una sola página, directa a la consulta.",
  },
  {
    id: "multipage",
    name: "Sitio multipage",
    phrase: "un sitio multipage",
    description: "Varias páginas conectadas para negocios que tienen más de una historia que contar.",
    fit: "Ofrecés varias cosas o le hablás a públicos distintos, y cada uno tiene que encontrar lo suyo.",
    reason: "Cada cosa que ofrecés tiene su propio lugar.",
  },
  {
    id: "tienda",
    name: "Tienda online",
    phrase: "una tienda online",
    description: "Catálogo, carrito, checkout y medios de pago integrados, lista para vender.",
    fit: "Vendés productos y querés que el pedido y el pago no dependan de contestar mensajes.",
    reason: "El pedido y el pago se resuelven sin mensajes de por medio.",
  },
  {
    id: "medida",
    name: "Sitio a medida",
    phrase: "un sitio a medida",
    description: "Para cuando el proyecto necesita funciones, integraciones o flujos propios del negocio.",
    fit: "Necesitás turnos, cuentas de clientes o que la web se conecte con tu sistema.",
    reason: "Los turnos y las cuentas de clientes necesitan funciones propias.",
  },
];

/** Gana lo más complejo: funciones propias, después cobrar, después tener varias partes. */
export function recommendWebPage(parts: readonly WebPartId[]): WebPageType {
  if (parts.includes("turnos") || parts.includes("usuarios")) return findOption(WEB_PAGE_TYPES, "medida");
  if (parts.includes("pagos")) return findOption(WEB_PAGE_TYPES, "tienda");
  if (parts.includes("secciones") || parts.includes("catalogo")) return findOption(WEB_PAGE_TYPES, "multipage");
  return findOption(WEB_PAGE_TYPES, "landing");
}

export function createWebMessage(parts: readonly WebPartId[]): string {
  // En el orden de la lista y no en el que se tocaron, para que se lea parejo.
  const phrases = WEB_PARTS.filter((part) => parts.includes(part.id)).map((part) => part.phrase);
  const detail = phrases.length > 0 ? ` con ${joinList(phrases)}` : "";
  return `${MESSAGE_GREETING} Quiero ${recommendWebPage(parts).phrase}${detail}. ${MESSAGE_REQUEST}`;
}
