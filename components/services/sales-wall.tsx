import type { SalesAnalysis } from "@/lib/break-even";

export const WALL_CAPACITY = 120;

const block = "h-[22px] w-[calc((100%-11*5px)/12)] rounded-[5px] transition-colors duration-300";
const tones = {
  gastos: "bg-pomelo shadow-[inset_0_-4px_0_rgb(130_32_10/0.24)]",
  ganancia: "bg-azul shadow-[inset_0_-4px_0_rgb(11_19_51/0.22)]",
  perdida: "bg-tinta shadow-[inset_0_-4px_0_rgb(255_255_255/0.14)]",
  falta: "border-2 border-dashed border-pomelo-hondo/45",
} as const;

type SalesWallProps = { analysis: SalesAnalysis; sales: number };

/** Cada bloque es una venta del mes. Se apilan desde el piso. */
export function SalesWall({ analysis: { breakEven }, sales }: SalesWallProps) {
  const needed = Math.min(breakEven ?? 0, WALL_CAPACITY);
  const total = Math.max(sales, needed);

  const getTone = (index: number): keyof typeof tones => {
    if (breakEven === null) return "perdida";
    if (index >= sales) return "falta";
    return index < breakEven ? "gastos" : "ganancia";
  };

  const legend: (keyof typeof tones)[] =
    breakEven === null ? ["perdida"] : sales < breakEven ? ["gastos", "falta"] : ["gastos", "ganancia"];
  const labels = { gastos: "Pagan los gastos", ganancia: "Te dejan plata", perdida: "Pierden plata", falta: "Te faltan" };

  return (
    <div aria-hidden="true" className="w-full">
      <p className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[15px]">
        {legend.map((tone) => (
          <span key={tone} className="flex items-center gap-2">
            <span className={`h-[18px] w-[18px] rounded-[5px] ${tones[tone]}`} />
            {labels[tone]}
          </span>
        ))}
        <span className="text-tinta/70">Un bloque, una venta</span>
      </p>
      {/* wrap-reverse llena primero la fila del piso. */}
      <div className="flex min-h-[265px] flex-wrap-reverse content-start gap-[5px] pb-[3px]">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={`${block} ${tones[getTone(index)]}`} />
        ))}
      </div>
    </div>
  );
}
