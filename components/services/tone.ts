import type { NeedSide } from "@/lib/brief";

/** El color de cada página dice de qué lado de la balanza está el servicio. */
export const SERVICE_TONES = {
  codigo: {
    background: "bg-cielo",
    example: "bg-azul text-white",
    pesa: "",
  },
  negocio: {
    background: "bg-pomelo-suave",
    example: "bg-pomelo text-tinta",
    pesa: "pesa-negocio",
  },
} as const satisfies Record<NeedSide, Record<string, string>>;
