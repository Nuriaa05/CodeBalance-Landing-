import type { WordmarkTone } from "@/components/landing/wordmark";
import type { ServiceId } from "@/lib/services";

type ServiceTone = {
  hero: string;
  /** Colores del menú mientras está sobre la portada. */
  nav: WordmarkTone;
  /** Pesa de los selectores marcados en la portada. */
  chip: string;
  /** Opción recomendada y su contraparte. */
  option: string;
  optionRest: string;
  example: string;
  contact: string;
  contactAction: "codigo" | "negocio" | "tinta";
};

const onDark = "text-white [--ring:#fff]";
const onPomelo = "[--ring:var(--tinta)]";

/**
 * Cada servicio tiene su color. Los de código van en azules y los de negocio en
 * pomelos; finanzas usa el fondo oscuro para que se distingan sus bloques.
 */
export const SERVICE_TONES: Record<ServiceId, ServiceTone> = {
  web: {
    hero: "bg-cielo",
    nav: "color",
    chip: "",
    option: `bg-azul ${onDark}`,
    optionRest: "bg-cielo-suave",
    example: `bg-azul ${onDark}`,
    contact: "bg-cielo",
    contactAction: "codigo",
  },
  sistemas: {
    hero: `bg-azul ${onDark}`,
    nav: "clara",
    chip: "pesa-tinta",
    option: `bg-azul ${onDark}`,
    optionRest: "bg-cielo-suave",
    example: "bg-cielo",
    contact: "bg-cielo",
    contactAction: "codigo",
  },
  presencia: {
    hero: "bg-pomelo-suave",
    nav: "color",
    chip: "pesa-negocio",
    option: `bg-pomelo ${onPomelo}`,
    optionRest: "bg-pomelo-suave/55",
    example: `bg-pomelo ${onPomelo}`,
    contact: "bg-pomelo-suave",
    contactAction: "negocio",
  },
  finanzas: {
    hero: `bg-tinta ${onDark}`,
    nav: "clara",
    chip: "pesa-negocio",
    option: `bg-pomelo ${onPomelo}`,
    optionRest: "bg-pomelo-suave/55",
    example: `bg-pomelo ${onPomelo}`,
    contact: "bg-pomelo-suave",
    contactAction: "negocio",
  },
  marketing: {
    hero: `bg-pomelo ${onPomelo}`,
    nav: "tinta",
    chip: "pesa-tinta",
    option: `bg-pomelo ${onPomelo}`,
    optionRest: "bg-pomelo-suave/55",
    example: `bg-tinta ${onDark}`,
    contact: `bg-pomelo ${onPomelo}`,
    contactAction: "tinta",
  },
};
