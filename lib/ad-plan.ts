import { MESSAGE_GREETING, MESSAGE_REQUEST, findOption, type ServiceOption } from "./service-option.ts";

export type AdGoalId = "consultas" | "conocer" | "volver";
export type AdHookId = "oferta" | "novedad" | "proceso";
export type AdFormatId = "historia" | "publicacion" | "buscador";
export type MarketingTypeId = "publicidad" | "marca";

export type AdPlan = { goal: AdGoalId; hook: AdHookId; format: AdFormatId };

export const MARKETING_TYPES: readonly ServiceOption<MarketingTypeId>[] = [
  {
    id: "publicidad",
    name: "Publicidad digital",
    phrase: "publicidad digital",
    description: "Campañas orientadas a resultados, con creatividad y análisis para atraer clientes.",
    fit: "Tenés algo para vender ahora y necesitás que más personas consulten.",
    reason: "Una campaña con un objetivo que se puede contar.",
  },
  {
    id: "marca",
    name: "Posicionamiento de marca",
    phrase: "posicionamiento de marca",
    description: "Una estrategia para que te reconozcan y te elijan cuando llega el momento de comprar.",
    fit: "Tu producto es bueno, pero la gente todavía no sabe que existís o te confunde con otro.",
    reason: "Que te tengan presente cuando llegue el momento de comprar.",
  },
];

type AdGoal = {
  id: AdGoalId;
  label: string;
  phrase: string;
  /** Texto del botón del anuncio. */
  action: string;
  metric: string;
  detail: string;
  solvedBy: MarketingTypeId;
};

export const AD_GOALS: readonly AdGoal[] = [
  {
    id: "consultas",
    label: "Que me escriban",
    phrase: "que me escriban más clientes",
    action: "Escribinos",
    metric: "Mediríamos cuánto cuesta cada consulta.",
    detail: "Probamos versiones y el presupuesto va a la que trae más mensajes.",
    solvedBy: "publicidad",
  },
  {
    id: "conocer",
    label: "Que me conozcan",
    phrase: "que me conozca más gente",
    action: "Ver más",
    metric: "Mediríamos a cuánta gente nueva llega.",
    detail: "Y cuántos se quedan a mirar. Sirve para que te tengan presente antes de necesitarte.",
    solvedBy: "marca",
  },
  {
    id: "volver",
    label: "Que vuelvan",
    phrase: "que mis clientes vuelvan a comprar",
    action: "Comprar de nuevo",
    metric: "Mediríamos cuántos vuelven a comprar.",
    detail: "Le hablamos a quienes ya te conocen, con un motivo para volver.",
    solvedBy: "publicidad",
  },
];

export const AD_HOOKS: readonly { id: AdHookId; label: string; phrase: string; headline: string; line: string }[] = [
  { id: "oferta", label: "Una oferta", phrase: "una oferta", headline: "20 % off", line: "Solo por esta semana" },
  { id: "novedad", label: "Algo nuevo", phrase: "algo nuevo", headline: "Recién llegado", line: "Conocelo antes que nadie" },
  { id: "proceso", label: "Cómo lo hago", phrase: "cómo trabajo", headline: "Así se hace", line: "Hecho por nosotros, paso a paso" },
];

export const AD_FORMATS: readonly { id: AdFormatId; label: string; phrase: string }[] = [
  { id: "historia", label: "Historia", phrase: "en historias" },
  { id: "publicacion", label: "Publicación", phrase: "en publicaciones" },
  { id: "buscador", label: "Buscador", phrase: "en el buscador" },
];

function pick<Item extends { id: string }>(items: readonly Item[], id: Item["id"]): Item {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Opción desconocida: ${id}`);
  return item;
}

export const describeAd = ({ goal, hook, format }: AdPlan) => ({
  goal: pick(AD_GOALS, goal),
  hook: pick(AD_HOOKS, hook),
  format: pick(AD_FORMATS, format),
});

export const recommendMarketing = (plan: AdPlan): ServiceOption<MarketingTypeId> =>
  findOption(MARKETING_TYPES, describeAd(plan).goal.solvedBy);

export function createMarketingMessage(plan: AdPlan): string {
  const { goal, hook, format } = describeAd(plan);
  return `${MESSAGE_GREETING} Quiero una campaña para ${goal.phrase}, mostrando ${hook.phrase} ${format.phrase}. ${MESSAGE_REQUEST}`;
}
