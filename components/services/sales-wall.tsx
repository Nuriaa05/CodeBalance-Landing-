import type { SalesAnalysis } from "@/lib/break-even";

export const WALL_CAPACITY = 120;

const COLUMNS = 10;
const tones = {
  gastos: "bg-pomelo shadow-[inset_0_-4px_0_rgb(130_32_10/0.24)]",
  ganancia: "bg-azul shadow-[inset_0_-4px_0_rgb(11_19_51/0.22)]",
  perdida: "bg-white/30 shadow-[inset_0_-4px_0_rgb(11_19_51/0.22)]",
  falta: "border-2 border-dashed border-pomelo/70",
} as const;

type Tone = keyof typeof tones;

/** Filas desde el piso hacia arriba. */
function Rows({ count, getTone }: { count: number; getTone: (index: number) => Tone }) {
  return Array.from({ length: Math.ceil(count / COLUMNS) }, (_, row) => (
    <div key={row} className="flex min-h-2.5 shrink basis-6 gap-[5px] lg:basis-[2.375rem]">
      {Array.from({ length: Math.min(COLUMNS, count - row * COLUMNS) }, (_, column) => (
        <span
          key={column}
          className={`w-[calc((100%-9*5px)/10)] rounded-[5px] transition-colors duration-300 ${tones[getTone(row * COLUMNS + column)]}`}
        />
      ))}
    </div>
  ));
}

type SalesWallProps = { analysis: SalesAnalysis; sales: number };

/**
 * Cada bloque es una venta del mes. La tabla marca dónde se cubren los gastos:
 * lo que se apila arriba es ganancia. Es decorativa: el resultado también se dice en texto.
 */
export function SalesWall({ analysis: { breakEven }, sales }: SalesWallProps) {
  const isLosing = breakEven === null;
  const below = isLosing ? sales : Math.min(breakEven, WALL_CAPACITY);
  const above = isLosing ? 0 : Math.max(0, sales - breakEven);

  const mark = isLosing
    ? { label: "Ninguna venta deja plata", detail: "" }
    : {
        label: above > 0 ? "Desde acá ganás" : breakEven > WALL_CAPACITY ? "Empatás más arriba" : "Acá empatás",
        detail: breakEven === 0 ? "" : `${breakEven.toLocaleString("es-AR")} cubren los gastos`,
      };

  return (
    <div aria-hidden="true" className="flex max-h-full min-h-[17rem] w-full flex-col-reverse gap-[5px] pb-[3px]">
      <Rows
        count={below}
        getTone={(index) => (isLosing ? "perdida" : index < sales ? "gastos" : "falta")}
      />
      <p className="-mx-2 my-1 flex h-10 shrink-0 items-center justify-between gap-3 rounded-lg bg-white px-3.5 text-[15px] leading-none text-tinta shadow-[inset_0_-4px_0_rgb(11_19_51/0.14)] max-[359px]:text-[13px]">
        <strong className="font-[720]">{mark.label}</strong>
        <span className="tabular-nums text-grafito">{mark.detail}</span>
      </p>
      <Rows count={above} getTone={() => "ganancia"} />
    </div>
  );
}
