"use client";

import { useState, type CSSProperties, type JSX } from "react";
import { Check, Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pesos } from "@/lib/format";

export type ServiceDemoId = "compra" | "stock" | "buscador" | "precio" | "anuncios";

const ORDER_SLOTS = 3;
const FIRST_ORDER = 101;

/** Tienda: cada toque confirma un pedido completo, sin mensajes de por medio. */
function PurchaseDemo() {
  const [orders, setOrders] = useState<number[]>([FIRST_ORDER]);

  return (
    <div className="grid w-full max-w-[34rem] gap-4 sm:grid-cols-[1fr_1.05fr]">
      <div className="rounded-2xl bg-white p-3.5 text-tinta">
        <div className="grid aspect-[2/1] place-items-center rounded-xl bg-cielo sm:aspect-[4/3]">
          <ShoppingBag className="h-14 w-14 text-azul" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-2">
          <p className="font-[640]">Tu producto</p>
          <p className="font-[640] tabular-nums">{pesos.format(12000)}</p>
        </div>
        <Button
          type="button"
          size="sm"
          className="mt-3 w-full"
          onClick={() => setOrders((prev) => [prev[0] + 1, ...prev].slice(0, ORDER_SLOTS))}
        >
          Comprar
        </Button>
      </div>

      <div className="flex flex-col gap-2 max-sm:[&>div:nth-of-type(3)]:hidden" aria-live="polite">
        <p className="mb-1 text-[15px] leading-snug text-white">
          {orders.length > 1
            ? "Esto es lo que ves vos, al instante:"
            : "Tocá “Comprar” como si fueras tu cliente. A vos te llega esto:"}
        </p>
        {orders.map((order) => (
          <div key={order} className="cae rounded-xl bg-white px-3.5 py-2.5 text-tinta">
            <p className="flex items-center gap-2 text-[15px] font-[640]">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-azul text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              Pedido {order} pagado
            </p>
            <p className="mt-0.5 text-sm text-grafito">Stock y venta ya registrados</p>
          </div>
        ))}
        {Array.from({ length: ORDER_SLOTS - orders.length }, (_, index) => (
          <div key={index} className="h-[4.125rem] rounded-xl bg-white/14" aria-hidden="true" />
        ))}
      </div>
    </div>
  );
}

const initialStock = [
  { id: "a", name: "Producto A", units: 9, min: 6 },
  { id: "b", name: "Producto B", units: 14, min: 5 },
  { id: "c", name: "Producto C", units: 7, min: 5 },
];

/** Sistema: vender descuenta stock y avisa solo cuando hay que reponer. */
function StockDemo() {
  const [rows, setRows] = useState(initialStock);

  const sell = (id: string) =>
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        return row.units <= 1 ? { ...row, units: row.min * 3 } : { ...row, units: row.units - 1 };
      })
    );

  return (
    <div className="w-full max-w-[34rem] rounded-2xl bg-white p-2 text-tinta">
      <ul>
        {rows.map((row) => {
          const isLow = row.units <= row.min;
          return (
            <li
              key={row.id}
              className={`grid grid-cols-[1fr_auto_auto] items-center gap-x-4 rounded-xl px-3 py-2.5 transition-colors duration-300 ${
                isLow ? "bg-pomelo-suave" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="font-[640]">{row.name}</p>
                <p className={`text-sm ${isLow ? "font-[640] text-pomelo-hondo" : "text-grafito"}`}>
                  {isLow ? "Reponer: aviso enviado" : `Mínimo ${row.min}`}
                </p>
              </div>
              <p key={row.units} className="cae font-mono text-2xl font-medium tabular-nums">
                {row.units}
              </p>
              <Button type="button" size="sm" variant="tinta" onClick={() => sell(row.id)}>
                Vender<span className="sr-only"> {row.name}</span>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const searchRows = ["Tu negocio", "Otro negocio", "Un directorio", "Otro más"];
const ROW_HEIGHT = 58;

/** Buscador: el mismo resultado antes y después de trabajar el SEO. */
function SearchDemo() {
  const [isOptimized, setIsOptimized] = useState(false);
  const positions = isOptimized ? [0, 1, 2, 3] : [3, 0, 1, 2];

  return (
    <div className="w-full max-w-[34rem]">
      <div className="rounded-2xl bg-white p-3 text-tinta">
        <p className="flex items-center gap-2.5 rounded-xl bg-algodon px-3.5 py-2.5 text-[15px] text-grafito">
          <Search className="h-4 w-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
          lo que vendés + tu ciudad
        </p>
        <ul className="relative mt-2" style={{ height: searchRows.length * ROW_HEIGHT }}>
          {searchRows.map((row, index) => {
            const isYours = index === 0;
            return (
              <li
                key={row}
                className={`absolute inset-x-0 flex h-[52px] items-center gap-3 rounded-xl px-3.5 transition-transform duration-700 ease-salto ${
                  isYours ? "pesa pesa-negocio z-10 pb-1" : "text-grafito"
                }`}
                style={{ transform: `translateY(${positions[index] * ROW_HEIGHT}px)` }}
              >
                <span className="font-mono text-sm tabular-nums">{positions[index] + 1}</span>
                <span className={isYours ? "" : "font-medium"}>{row}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <Button
        type="button"
        size="sm"
        variant="tinta"
        className="mt-3"
        aria-pressed={isOptimized}
        onClick={() => setIsOptimized((prev) => !prev)}
      >
        {isOptimized ? "Ver cómo estaba" : "Optimizar mi negocio"}
      </Button>
    </div>
  );
}

/** Finanzas: margen sobre el precio, y el error típico de sumarlo al costo. */
export function PriceDemo() {
  const [cost, setCost] = useState(10000);
  const [margin, setMargin] = useState(30);
  const price = cost / (1 - margin / 100);
  const wrongPrice = cost * (1 + margin / 100);
  const wrongMargin = Math.round(((wrongPrice - cost) / wrongPrice) * 100);

  return (
    <div className="w-full max-w-[34rem] rounded-2xl bg-white p-5 text-tinta">
      <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        <label className="block">
          <span className="flex justify-between text-[15px]">
            Te cuesta <strong className="font-[640] tabular-nums">{pesos.format(cost)}</strong>
          </span>
          <input
            type="range"
            className="rango mt-1"
            min={1000}
            max={50000}
            step={500}
            value={cost}
            style={{ "--avance": `${((cost - 1000) / 49000) * 100}%` } as CSSProperties}
            onChange={(event) => setCost(Number(event.target.value))}
          />
        </label>
        <label className="block">
          <span className="flex justify-between text-[15px]">
            Querés ganar <strong className="font-[640] tabular-nums">{margin} %</strong>
          </span>
          <input
            type="range"
            className="rango mt-1"
            min={10}
            max={60}
            step={1}
            value={margin}
            style={{ "--avance": `${((margin - 10) / 50) * 100}%` } as CSSProperties}
            onChange={(event) => setMargin(Number(event.target.value))}
          />
        </label>
      </div>
      <output className="mt-4 block border-t border-tinta/12 pt-4">
        <span className="block text-[15px] text-grafito">Tenés que venderlo a</span>
        <span className="block text-4xl font-[720] tracking-[-0.03em] tabular-nums [font-stretch:108%] sm:text-5xl">
          {pesos.format(price)}
        </span>
        <span className="mt-2 block text-[15px] leading-snug text-grafito">
          Si solo le sumás {margin} % al costo, cobrás {pesos.format(wrongPrice)} y ganás {wrongMargin} %, no{" "}
          {margin} %. Antes de impuestos.
        </span>
      </output>
    </div>
  );
}

const ads = [
  { id: "a", title: "20 % off en toda la tienda", detail: "Solo por esta semana" },
  { id: "b", title: "Llevá 3 y pagá 2", detail: "En productos seleccionados" },
];

/** Marketing: una prueba A/B contada desde el lugar del cliente. */
function AdsDemo() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="w-full max-w-[34rem]">
      <p className="mb-3 font-[640] text-tinta">¿Cuál de los dos anuncios tocarías?</p>
      <div className="grid grid-cols-2 gap-3">
        {ads.map((ad) => {
          const isPicked = picked === ad.id;
          return (
            <button
              key={ad.id}
              type="button"
              aria-pressed={isPicked}
              onClick={() => setPicked(ad.id)}
              className={`pesa pesa-clara pesa-boton flex min-h-[10rem] flex-col justify-between p-4 pb-5 text-left ${
                isPicked ? "pesa-marcada" : ""
              }`}
            >
              <span className="text-xl font-[720] leading-[1.05] tracking-[-0.03em] [font-stretch:108%] sm:text-2xl">
                {ad.title}
              </span>
              <span className="text-[15px] font-normal text-grafito">{ad.detail}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 min-h-[4.2em] text-[15px] leading-snug text-tinta" aria-live="polite">
        {picked
          ? `Elegiste el ${picked.toUpperCase()}. Otra persona elige el otro. Por eso probamos las dos versiones y ponemos el presupuesto en la que trae más consultas.`
          : "Tocá uno y te contamos qué hacemos con esa respuesta."}
      </p>
    </div>
  );
}

const demos: Record<ServiceDemoId, () => JSX.Element> = {
  compra: PurchaseDemo,
  stock: StockDemo,
  buscador: SearchDemo,
  precio: PriceDemo,
  anuncios: AdsDemo,
};

export function ServiceDemo({ id }: { id: ServiceDemoId }) {
  const Demo = demos[id];
  return <Demo />;
}
