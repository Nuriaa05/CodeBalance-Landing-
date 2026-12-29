import { joinList } from "./brief.ts";
import { MESSAGE_GREETING, MESSAGE_REQUEST, type ServiceOption } from "./service-option.ts";

export type ManualTaskId = "ventas" | "stock" | "presupuestos" | "copiar" | "avisos" | "buscar";
export type SystemTypeId = "gestion" | "automatizacion" | "datos";

/** Minutos por día de cada tarea. Las que no se hacen a mano no figuran. */
export type ManualMinutes = Partial<Record<ManualTaskId, number>>;

export const MINUTES_STEP = 15;
export const MAX_MINUTES = 120;
export const DEFAULT_MINUTES = 30;
export const WORKDAYS = 22;

type ManualTask = {
  id: ManualTaskId;
  label: string;
  phrase: string;
  /** Qué pasa con la tarea cuando la toma el sistema. */
  solution: string;
  solvedBy: SystemTypeId;
};

export const MANUAL_TASKS: readonly ManualTask[] = [
  { id: "ventas", label: "Anotar ventas", phrase: "anotar ventas", solution: "Se registran al cobrar", solvedBy: "gestion" },
  { id: "stock", label: "Contar stock", phrase: "contar stock", solution: "Se descuenta solo", solvedBy: "gestion" },
  { id: "presupuestos", label: "Armar presupuestos", phrase: "armar presupuestos", solution: "Salen de una plantilla", solvedBy: "automatizacion" },
  { id: "copiar", label: "Copiar datos", phrase: "copiar datos de un lado a otro", solution: "Se copian solos", solvedBy: "automatizacion" },
  { id: "avisos", label: "Mandar avisos", phrase: "mandar avisos", solution: "Se mandan solos", solvedBy: "automatizacion" },
  { id: "buscar", label: "Buscar datos", phrase: "buscar datos", solution: "Están en un buscador", solvedBy: "datos" },
];

export const SYSTEM_TYPES: readonly ServiceOption<SystemTypeId>[] = [
  {
    id: "gestion",
    name: "Sistema de gestión",
    phrase: "un sistema de gestión",
    description: "Paneles y herramientas para organizar información, usuarios y operaciones del día a día.",
    fit: "Las ventas, el stock o los clientes viven en planillas, cuadernos y mensajes distintos.",
    reason: "Las ventas y el stock quedan registrados en un solo lugar.",
  },
  {
    id: "automatizacion",
    name: "Automatización de procesos",
    phrase: "automatizar esos pasos",
    description: "Conectamos herramientas y flujos para sacarte tareas repetitivas y reducir errores.",
    fit: "Tus herramientas te sirven, pero alguien tiene que copiar, avisar o armar lo mismo todos los días.",
    reason: "Se repiten igual todos los días y pueden salir solos.",
  },
  {
    id: "datos",
    name: "Base de datos",
    phrase: "una base de datos",
    description: "Diseño, integración y mantenimiento de datos ordenados y listos para crecer con tu sistema.",
    fit: "La información existe, pero está repetida, desactualizada o cuesta encontrarla.",
    reason: "Con los datos en orden, encontrarlos deja de ser una tarea.",
  },
];

export const getDailyMinutes = (minutes: ManualMinutes): number =>
  Object.values(minutes).reduce((total, value) => total + value, 0);

export const getMonthlyHours = (minutes: ManualMinutes): number =>
  Math.round((getDailyMinutes(minutes) * WORKDAYS) / 60);

export function toggleTask(minutes: ManualMinutes, id: ManualTaskId): ManualMinutes {
  const { [id]: current, ...rest } = minutes;
  return current ? rest : { ...rest, [id]: DEFAULT_MINUTES };
}

/** Suma o resta un paso, sin salirse del rango. Para sacar una tarea está el selector. */
export function changeMinutes(minutes: ManualMinutes, id: ManualTaskId, delta: number): ManualMinutes {
  const next = (minutes[id] ?? 0) + delta;
  return { ...minutes, [id]: Math.min(MAX_MINUTES, Math.max(MINUTES_STEP, next)) };
}

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return `${minutes} min`;
  return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`;
}

/** Gana lo que resuelve más tiempo. En empate, el orden de SYSTEM_TYPES. */
export function recommendSystem(minutes: ManualMinutes): ServiceOption<SystemTypeId> | null {
  if (getDailyMinutes(minutes) === 0) return null;

  const timeSolvedBy = (type: SystemTypeId) =>
    MANUAL_TASKS.filter((task) => task.solvedBy === type).reduce((sum, task) => sum + (minutes[task.id] ?? 0), 0);

  return SYSTEM_TYPES.reduce((best, type) => (timeSolvedBy(type.id) > timeSolvedBy(best.id) ? type : best));
}

export function createSystemMessage(minutes: ManualMinutes): string {
  const recommended = recommendSystem(minutes);
  if (!recommended) return `${MESSAGE_GREETING} Quiero ver qué se puede automatizar en mi negocio. ${MESSAGE_REQUEST}`;

  const tasks = joinList(MANUAL_TASKS.filter((task) => minutes[task.id]).map((task) => task.phrase));
  return `${MESSAGE_GREETING} Hoy hago a mano: ${tasks}. Me lleva unas ${getMonthlyHours(minutes)} horas por mes. Quiero ${recommended.phrase}. ${MESSAGE_REQUEST}`;
}

