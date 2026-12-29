import { joinList } from "./brief.ts";
import { MESSAGE_GREETING, MESSAGE_REQUEST, findOption, type ServiceOption } from "./service-option.ts";

export type WebPartId = "secciones" | "catalogo" | "pagos" | "turnos" | "usuarios" | "whatsapp";
export type WebPageTypeId = "landing" | "multipage" | "tienda" | "medida";

/** Partes que se le pueden sumar a la página de muestra. */
export const WEB_PARTS: readonly { id: WebPartId; label: string; phrase: string }[] = [
  { id: "secciones", label: "Secciones", phrase: "varias secciones" },
  { id: "catalogo", label: "Catálogo", phrase: "un catálogo" },
  { id: "pagos", label: "Cobros", phrase: "cobro online" },
  { id: "turnos", label: "Turnos", phrase: "turnos" },
  { id: "usuarios", label: "Usuarios", phrase: "acceso para clientes" },
  { id: "whatsapp", label: "WhatsApp", phrase: "botón de WhatsApp" },
];

export type BusinessKindId = "comercio" | "profesional" | "comida";

type BusinessKind = {
  id: BusinessKindId;
  /** Cómo se dice después de "Tengo". */
  phrase: string;
  /** Contenido de la página de muestra. */
  site: {
    name: string;
    sections: readonly [string, string, string];
    headline: string;
    action: string;
    products: readonly { name: string; price: number }[];
    booking: { label: string; hours: readonly [string, string, string] };
    account: string;
  };
};

export const BUSINESS_KINDS: readonly BusinessKind[] = [
  {
    id: "comercio",
    phrase: "un comercio",
    site: {
      name: "Tu tienda",
      sections: ["Novedades", "Envíos", "Contacto"],
      headline: "Elegilo hoy, recibilo en casa",
      action: "Ver productos",
      products: [
        { name: "Remera", price: 18500 },
        { name: "Mochila", price: 42000 },
        { name: "Lentes", price: 26000 },
      ],
      booking: { label: "Retiro en local", hours: ["10:00", "12:30", "18:00"] },
      account: "Tu pedido está en camino",
    },
  },
  {
    id: "profesional",
    phrase: "un estudio o consultorio",
    site: {
      name: "Tu estudio",
      sections: ["Servicios", "Equipo", "Contacto"],
      headline: "Una consulta clara, sin vueltas",
      action: "Pedir turno",
      products: [
        { name: "Consulta", price: 25000 },
        { name: "Control", price: 15000 },
        { name: "Online", price: 20000 },
      ],
      booking: { label: "Martes 14", hours: ["9:00", "10:30", "12:00"] },
      account: "Tu turno es el martes",
    },
  },
  {
    id: "comida",
    phrase: "un local de comida",
    site: {
      name: "Tu cocina",
      sections: ["Carta", "Pedidos", "Contacto"],
      headline: "Del horno a tu mesa",
      action: "Ver la carta",
      products: [
        { name: "Pizza", price: 14500 },
        { name: "Torta", price: 6800 },
        { name: "Café", price: 3200 },
      ],
      booking: { label: "Mesa para 2", hours: ["20:30", "21:30", "22:30"] },
      account: "¿Repetimos lo de siempre?",
    },
  },
];

export const getBusinessKind = (id: BusinessKindId): BusinessKind =>
  BUSINESS_KINDS.find((kind) => kind.id === id) ?? BUSINESS_KINDS[0];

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

/** El rubro va solo si la persona lo eligió: el de entrada es un ejemplo. */
export function createWebMessage(parts: readonly WebPartId[], kind: BusinessKindId | null = null): string {
  // En el orden de la lista y no en el que se tocaron, para que se lea parejo.
  const phrases = WEB_PARTS.filter((part) => parts.includes(part.id)).map((part) => part.phrase);
  const detail = phrases.length > 0 ? ` con ${joinList(phrases)}` : "";
  const business = kind ? ` Tengo ${getBusinessKind(kind).phrase}.` : "";
  return `${MESSAGE_GREETING}${business} Quiero ${recommendWebPage(parts).phrase}${detail}. ${MESSAGE_REQUEST}`;
}
