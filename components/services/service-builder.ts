import type { ReactNode } from "react";

/**
 * Secciones fijas que cada página le pasa a su pieza interactiva. Donde hay un
 * trabajo real va antes que las opciones; donde hay una prueba, después.
 */
export type ServiceBuilderProps = { example: ReactNode; details: ReactNode };
