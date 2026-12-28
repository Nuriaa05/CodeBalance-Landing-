/** Una de las formas de contratar un servicio, con lo que hace falta para recomendarla. */
export type ServiceOption<Id extends string = string> = {
  id: Id;
  name: string;
  /** Cómo se dice dentro de una frase: "te conviene …". */
  phrase: string;
  description: string;
  fit: string;
  reason: string;
};

export function findOption<Id extends string>(options: readonly ServiceOption<Id>[], id: Id): ServiceOption<Id> {
  const option = options.find((item) => item.id === id);
  if (!option) throw new Error(`Opción desconocida: ${id}`);
  return option;
}

export const MESSAGE_GREETING = "Hola, vengo de la web de CodeBalance.";
export const MESSAGE_REQUEST = "¿Me pasan un presupuesto?";
