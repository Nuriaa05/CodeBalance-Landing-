import { joinList } from "./brief.ts";
import { MESSAGE_GREETING, MESSAGE_REQUEST, type ServiceOption } from "./service-option.ts";

export type SearchFixId = "titulo" | "descripcion" | "direccion" | "paginas" | "foto";
export type SeoTypeId = "tecnico" | "contenido" | "diseno";

export const SEARCH_FIXES: readonly { id: SearchFixId; label: string; phrase: string; solvedBy: SeoTypeId }[] = [
  { id: "titulo", label: "Título", phrase: "el título", solvedBy: "contenido" },
  { id: "descripcion", label: "Descripción", phrase: "la descripción", solvedBy: "contenido" },
  { id: "direccion", label: "Dirección", phrase: "la dirección de las páginas", solvedBy: "tecnico" },
  { id: "paginas", label: "Páginas", phrase: "el orden de las páginas", solvedBy: "tecnico" },
  { id: "foto", label: "Foto", phrase: "las fotos", solvedBy: "diseno" },
];

export const SEO_TYPES: readonly ServiceOption<SeoTypeId>[] = [
  {
    id: "tecnico",
    name: "SEO técnico",
    phrase: "SEO técnico",
    description: "Dejamos el sitio en condiciones para que un buscador lo recorra, lo entienda y lo cargue rápido.",
    fit: "Tu sitio existe hace tiempo, pero no aparece o aparece con páginas que no corresponden.",
    reason: "Primero, que el buscador pueda leer bien tu sitio.",
  },
  {
    id: "contenido",
    name: "SEO de contenido",
    phrase: "SEO de contenido",
    description: "Títulos, textos y páginas escritos con las palabras que usan tus clientes cuando buscan.",
    fit: "Te encuentran por tu nombre, pero no por lo que vendés.",
    reason: "Que se entienda qué vendés antes de entrar.",
  },
  {
    id: "diseno",
    name: "Diseño e integración",
    phrase: "diseño e integración",
    description: "Diseño coherente con tu marca, sumado a tu sitio o sistema sin romper lo que ya funciona.",
    fit: "La gente entra, pero el sitio quedó viejo o no se parece a tu negocio.",
    reason: "Que lo que se ve esté a la altura de lo que vendés.",
  },
];

export const EXAMPLE_OFFER = "muebles a medida";
export const EXAMPLE_CITY = "Resistencia";

const cleanText = (text: string) => text.trim().replace(/\s+/g, " ");
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type SearchSubject = { offer: string; city: string };

export type SearchResult = { query: string; title: string; address: string; description: string };

/** Cómo se vería el resultado con los arreglos elegidos. Sin texto propio usa un ejemplo. */
export function buildSearchResult({ offer, city }: SearchSubject, fixes: readonly SearchFixId[]): SearchResult {
  const what = cleanText(offer) || EXAMPLE_OFFER;
  const where = cleanText(city) || EXAMPLE_CITY;
  const has = (id: SearchFixId) => fixes.includes(id);
  const slug = slugify(what);

  return {
    query: `${what} en ${where}`.toLowerCase(),
    title: has("titulo") ? `${capitalize(what)} en ${where} | Tu negocio` : "Inicio",
    address: has("direccion") ? `tunegocio.com${slug ? ` › ${slug}` : ""}` : "tunegocio.com/index.php?pag=12",
    description: has("descripcion")
      ? `${capitalize(what)} en ${where}. Mirá opciones, precios y cómo pedir. Respondemos por WhatsApp.`
      : "Bienvenidos a nuestro sitio web. Inicio. Nosotros. Galería. Contacto. Todos los derechos…",
  };
}

/** Otros resultados de la misma búsqueda, para tener con qué comparar. */
export function buildOtherResults({ offer, city }: SearchSubject): Omit<SearchResult, "query">[] {
  const what = capitalize(cleanText(offer) || EXAMPLE_OFFER);
  const where = cleanText(city) || EXAMPLE_CITY;

  return [
    {
      title: `${what}: lista de negocios`,
      address: "unaguia.com › listado",
      description: `Direcciones y teléfonos en ${where} y alrededores.`,
    },
    {
      title: `${what}, consejos para elegir`,
      address: "unblog.com › notas",
      description: "Qué mirar antes de decidirte y qué preguntar.",
    },
    {
      title: `${what}: preguntas frecuentes`,
      address: "unforo.com › preguntas",
      description: "Respuestas de personas que ya compraron.",
    },
  ];
}

/** Gana el tipo con más arreglos elegidos. En empate, el orden de SEO_TYPES. */
export function recommendSeo(fixes: readonly SearchFixId[]): ServiceOption<SeoTypeId> | null {
  if (fixes.length === 0) return null;

  const count = (type: SeoTypeId) =>
    SEARCH_FIXES.filter((fix) => fix.solvedBy === type && fixes.includes(fix.id)).length;

  return SEO_TYPES.reduce((best, type) => (count(type.id) > count(best.id) ? type : best));
}

export function createSeoMessage({ offer, city }: SearchSubject, fixes: readonly SearchFixId[]): string {
  const what = cleanText(offer);
  const where = cleanText(city);
  // El ejemplo es solo para mostrar: al mensaje va lo que la persona escribió.
  const goal = what
    ? `Quiero que me encuentren cuando buscan “${what}${where ? ` en ${where}` : ""}”.`
    : `Quiero que me encuentren en Google${where ? ` en ${where}` : ""}.`;
  const phrases = SEARCH_FIXES.filter((fix) => fixes.includes(fix.id)).map((fix) => fix.phrase);
  const detail = phrases.length > 0 ? ` Me gustaría mejorar ${joinList(phrases)}.` : "";

  return `${MESSAGE_GREETING} ${goal}${detail} ${MESSAGE_REQUEST}`;
}
