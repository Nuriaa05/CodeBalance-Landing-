export type NeedSide = "codigo" | "negocio";
export type NeedId = "web" | "tienda" | "sistema" | "marketing" | "seo" | "finanzas";

export type Need = {
  id: NeedId;
  side: NeedSide;
  /** Texto de la pesa y del botón. */
  label: string;
  /** Cómo se dice dentro de "necesito …". */
  phrase: string;
};

export const NEEDS: readonly Need[] = [
  { id: "web", side: "codigo", label: "Página web", phrase: "una página web" },
  { id: "tienda", side: "codigo", label: "Tienda online", phrase: "una tienda online" },
  { id: "sistema", side: "codigo", label: "Sistema", phrase: "un sistema de gestión" },
  { id: "marketing", side: "negocio", label: "Marketing", phrase: "marketing" },
  { id: "seo", side: "negocio", label: "Google", phrase: "aparecer en Google" },
  { id: "finanzas", side: "negocio", label: "Finanzas", phrase: "ordenar las finanzas" },
];

/** Pesas que caen solas al abrir la página, en orden. */
export const INTRO_NEEDS: readonly NeedId[] = ["web", "marketing", "sistema", "finanzas"];

export type BalanceState = "vacia" | "codigo" | "negocio" | "equilibrio";

const needsById = new Map(NEEDS.map((need) => [need.id, need]));

export function getNeed(id: NeedId): Need {
  const need = needsById.get(id);
  if (!need) throw new Error(`Necesidad desconocida: ${id}`);
  return need;
}

export function getBalanceState(ids: readonly NeedId[]): BalanceState {
  if (ids.length === 0) return "vacia";

  const code = ids.filter((id) => getNeed(id).side === "codigo").length;
  const business = ids.length - code;

  if (code === business) return "equilibrio";
  return code > business ? "codigo" : "negocio";
}

/** Une una lista como se dice en castellano: "a", "a y b", "a, b y c". */
export function joinList(items: readonly string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

export type Brief = {
  name?: string;
  business?: string;
  needs: readonly NeedId[];
  timing?: string;
};

export function describeNeeds(ids: readonly NeedId[]): string {
  if (ids.length === 0) return "ayuda para definir qué me conviene";
  return joinList(ids.map((id) => getNeed(id).phrase));
}

export function createBriefMessage({ name, business, needs, timing }: Brief): string {
  const cleanName = name?.trim();
  const greeting = cleanName ? `Hola, soy ${cleanName}.` : "Hola, vengo de la web de CodeBalance.";
  const request = business
    ? `Tengo ${business} y necesito ${describeNeeds(needs)}.`
    : `Necesito ${describeNeeds(needs)}.`;
  const start = timing ? `Me gustaría empezar ${timing}.` : "¿Me pasan un presupuesto?";

  return `${greeting} ${request} ${start}`;
}
