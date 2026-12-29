import { pesos } from "./format.ts";
import { MESSAGE_GREETING, MESSAGE_REQUEST, findOption, type ServiceOption } from "./service-option.ts";

export type FinanceTypeId = "precios" | "control" | "impuestos";

export type SalesInput = { price: number; unitCost: number; fixedCosts: number; sales: number };

/**
 * pierde: cada venta cuesta lo mismo o más de lo que se cobra.
 * falta: las ventas no cubren los gastos fijos. empata: los cubren justo.
 */
export type SalesStatus = "pierde" | "falta" | "empata" | "gana";

export type SalesAnalysis = {
  status: SalesStatus;
  /** Lo que deja cada venta antes de los gastos fijos. */
  margin: number;
  profit: number;
  /** Ventas para cubrir los gastos fijos. null si ninguna cantidad alcanza. */
  breakEven: number | null;
};

export const FINANCE_TYPES: readonly ServiceOption<FinanceTypeId>[] = [
  {
    id: "precios",
    name: "Precios y rentabilidad",
    phrase: "revisar precios y rentabilidad",
    description: "Determinación de precios, presupuestos y análisis de qué te deja plata y qué no.",
    fit: "Ponés los precios a ojo, mirando a la competencia o sumándole un porcentaje al costo.",
    reason: "Primero, que cada venta te deje algo.",
  },
  {
    id: "control",
    name: "Control y proyección",
    phrase: "armar control y proyecciones",
    description: "Herramientas de control, proyecciones financieras y planificación estratégica.",
    fit: "El negocio funciona, y querés saber si podés contratar, invertir o abrir otro local.",
    reason: "Con ganancia, el paso siguiente es planificar.",
  },
  {
    id: "impuestos",
    name: "Impuestos",
    phrase: "ordenar los impuestos",
    description: "Manejo impositivo de monotributistas y responsables inscriptos (persona física).",
    fit: "Vendés por tu cuenta y querés tener al día la parte impositiva.",
    reason: "La parte impositiva al día.",
  },
];

export function analyzeSales({ price, unitCost, fixedCosts, sales }: SalesInput): SalesAnalysis {
  const margin = price - unitCost;
  const profit = margin * sales - fixedCosts;

  if (margin <= 0) return { status: "pierde", margin, profit, breakEven: null };

  const status = profit > 0 ? "gana" : profit === 0 ? "empata" : "falta";
  return { status, margin, profit, breakEven: Math.ceil(fixedCosts / margin) };
}

const countSales = (count: number) => (count === 1 ? "1 venta" : `${count.toLocaleString("es-AR")} ventas`);

export function describeSales({ status, margin, profit, breakEven }: SalesAnalysis, sales: number) {
  if (status === "pierde" || breakEven === null) {
    return {
      title: margin === 0 ? "Cada venta te deja cero." : `Cada venta te hace perder ${pesos.format(-margin)}.`,
      detail: "Vender más no lo arregla: hay que revisar el precio o el costo.",
    };
  }
  if (status === "falta") {
    const missing = breakEven - sales;
    return {
      title: `Te ${missing === 1 ? "falta" : "faltan"} ${countSales(missing)} para empatar.`,
      detail: `Con ${countSales(breakEven)} cubrís los gastos fijos. Hoy al mes le faltan ${pesos.format(-profit)}.`,
    };
  }
  if (status === "empata") {
    return {
      title: "Estás justo en el punto de equilibrio.",
      detail: `La próxima venta es la primera que te deja ${pesos.format(margin)}. Antes de impuestos.`,
    };
  }
  return {
    title: `Te quedan ${pesos.format(profit)} por mes.`,
    detail:
      breakEven === 0
        ? `Sin gastos fijos, cada venta te deja ${pesos.format(margin)}. Antes de impuestos.`
        : `Con ${countSales(breakEven)} cubrís los gastos fijos. Después, cada una te deja ${pesos.format(margin)}. Antes de impuestos.`,
  };
}

/** Con ganancia conviene planificar; sin ganancia, revisar precios. */
export const recommendFinance = ({ status }: SalesAnalysis): ServiceOption<FinanceTypeId> =>
  findOption(FINANCE_TYPES, status === "gana" ? "control" : "precios");

const situations: Record<SalesStatus, string> = {
  pierde: "Hice la cuenta en la página y cada venta no me deja ganancia.",
  falta: "Hice la cuenta en la página y mis ventas no cubren los gastos fijos.",
  empata: "Hice la cuenta en la página y estoy justo en equilibrio.",
  gana: "Hice la cuenta en la página y quiero planificar cómo crecer.",
};

/** Las cifras quedan afuera a propósito: son datos del negocio de quien consulta. */
export function createFinanceMessage(analysis: SalesAnalysis): string {
  return `${MESSAGE_GREETING} ${situations[analysis.status]} Quiero ${recommendFinance(analysis).phrase}. ${MESSAGE_REQUEST}`;
}
