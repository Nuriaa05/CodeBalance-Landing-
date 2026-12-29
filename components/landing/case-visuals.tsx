"use client";

import Image from "next/image";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { pesos } from "@/lib/format";

export function MedicalSiteVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_70px_-20px_rgb(11_19_51/0.55)]">
      <div className="flex h-10 items-center gap-1.5 px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="mx-auto pr-10 text-sm text-grafito">drmasedo.com</span>
      </div>
      <div className="overflow-hidden">
        <Image
          src="/trabajo-masedo.webp"
          alt="Portada del sitio del Dr. Masedo Carlos Dante, cirujano plástico"
          width={1200}
          height={750}
          sizes="(min-width: 1024px) 50vw, 90vw"
          className="w-full transition-transform duration-1000 ease-suave group-hover:scale-[1.05]"
        />
      </div>
    </div>
  );
}

const phoneCases = [
  { id: "ondas", background: "repeating-radial-gradient(circle at 0 100%, #0f60ec 0 9px, #c3e0fc 9px 20px)" },
  { id: "sol", background: "radial-gradient(circle at 50% 72%, #ff7a5c 0 34%, #0b1333 35%)" },
  { id: "damero", background: "repeating-conic-gradient(#0b1333 0 25%, #f5f9ff 0 50%) 0 0 / 24px 24px" },
  { id: "rayas", background: "repeating-linear-gradient(135deg, #ffddd3 0 11px, #ff7a5c 11px 22px)" },
  { id: "puntos", background: "radial-gradient(#0f60ec 32%, transparent 34%) 0 0 / 19px 19px, #fff" },
  { id: "mitad", background: "linear-gradient(118deg, #0f60ec 50%, #c3e0fc 50%)" },
];

/** Fundas del rubro del cliente: cambian de diseño al tocarlas. */
export function PhoneCasesVisual() {
  const [offset, setOffset] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setOffset((prev) => prev + 1)}
      aria-label="Cambiar el diseño de las fundas"
      className="grid w-full grid-cols-3 gap-4 rounded-2xl p-2 sm:gap-6"
    >
      {phoneCases.slice(0, 3).map((phone, index) => {
        const design = phoneCases[(index * 2 + offset) % phoneCases.length];
        return (
          <span
            key={`${phone.id}-${offset}`}
            className={`cae relative block aspect-[1/2] rounded-[1.4rem] border-[3px] border-tinta sm:rounded-[2rem] ${
              index === 1 ? "-translate-y-3" : "translate-y-3"
            }`}
            style={{ background: design.background, animationDelay: `${index * 70}ms` }}
          >
            <span className="absolute left-[9%] top-[5%] grid w-[38%] grid-cols-1 gap-[12%] rounded-[32%] bg-tinta p-[7%]">
              <span className="aspect-square rounded-full bg-cielo/80 ring-2 ring-inset ring-tinta/50" />
              <span className="aspect-square rounded-full bg-cielo/80 ring-2 ring-inset ring-tinta/50" />
            </span>
          </span>
        );
      })}
    </button>
  );
}

const stockRows = [
  { name: "Lavandina 5 L", stock: 32, low: false },
  { name: "Detergente concentrado", stock: 4, low: true },
  { name: "Desodorante de piso", stock: 32, low: false },
  { name: "Trapo de piso", stock: 18, low: false },
];
const salesBars = [22, 38, 30, 54, 46, 72, 100];

export function StockVisual() {
  return (
    <div className="grid gap-3 rounded-2xl bg-white p-4 text-tinta shadow-[0_30px_70px_-24px_rgb(11_19_51/0.4)] sm:p-5 max-lg:in-[.pila]:gap-2 max-lg:in-[.pila]:p-3">
      <div className="flex items-end justify-between gap-4">
        <p className="font-[640]">Ventas de la semana</p>
        <div className="flex h-20 items-end gap-1.5 sm:h-24 max-lg:in-[.pila]:h-14 max-lg:in-[.pila]:gap-1" aria-hidden="true">
          {salesBars.map((height, index) => (
            <span
              key={index}
              className="w-5 origin-bottom rounded-md bg-azul transition-transform duration-500 ease-salto group-hover:scale-y-110 sm:w-7 max-lg:in-[.pila]:w-4"
              style={{ height: `${height}%`, transitionDelay: `${index * 35}ms` }}
            />
          ))}
        </div>
      </div>
      <ul className="border-t border-tinta/12 pt-2">
        {stockRows.map((row) => (
          <li
            key={row.name}
            className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[15px] max-lg:in-[.pila]:px-2 max-lg:in-[.pila]:py-1.5 max-lg:in-[.pila]:last:hidden ${
              row.low ? "bg-pomelo-suave" : ""
            }`}
          >
            <span>{row.name}</span>
            <span className="flex items-center gap-3">
              {row.low && <span className="text-sm font-[640] text-pomelo-hondo">Stock bajo</span>}
              <span className="w-8 text-right font-mono tabular-nums">{row.stock}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const cartItems = [
  { id: "combo", name: "Combo freezer", price: 7200, initial: 1 },
  { id: "nuggets", name: "Nuggets kids", price: 2560, initial: 2 },
];

/** Recreación de la caja de Lozano: se puede sumar, restar y cobrar. */
export function CheckoutVisual() {
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(cartItems.map((item) => [item.id, item.initial]))
  );
  const [isPaid, setIsPaid] = useState(false);
  const total = cartItems.reduce((sum, item) => sum + item.price * quantities[item.id], 0);

  const change = (id: string, delta: number) => {
    setIsPaid(false);
    setQuantities((prev) => ({ ...prev, [id]: Math.min(20, Math.max(0, prev[id] + delta)) }));
  };

  return (
    <div className="rounded-2xl bg-white p-4 text-tinta shadow-[0_30px_70px_-20px_rgb(0_0_0/0.6)] sm:p-6 max-lg:in-[.pila]:p-3 sm:max-lg:in-[.pila]:p-4">
      <p className="text-lg font-[720] tracking-[-0.02em] max-lg:in-[.pila]:sr-only">Nueva venta</p>
      <ul className="mt-3 max-lg:in-[.pila]:mt-0">
        {cartItems.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-t border-tinta/12 py-3 sm:grid-cols-[1fr_auto_6rem] sm:max-lg:in-[.pila]:grid-cols-[1fr_auto] max-lg:in-[.pila]:gap-x-2 max-lg:in-[.pila]:py-2 max-lg:in-[.pila]:leading-tight max-lg:in-[.pila]:first:border-t-0 max-lg:in-[.pila]:first:pt-0"
          >
            <span>
              <span className="block font-[640]">{item.name}</span>
              <span className="block text-sm text-grafito tabular-nums">{pesos.format(item.price)}</span>
            </span>
            <span className="flex items-center gap-1">
              <button
                type="button"
                aria-label={`Quitar ${item.name}`}
                onClick={() => change(item.id, -1)}
                className="pesa pesa-clara pesa-boton grid h-11 w-11 place-items-center pb-1"
              >
                <Minus className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
              </button>
              <span className="w-8 text-center font-mono text-lg tabular-nums">{quantities[item.id]}</span>
              <button
                type="button"
                aria-label={`Agregar ${item.name}`}
                onClick={() => change(item.id, 1)}
                className="pesa pesa-clara pesa-boton grid h-11 w-11 place-items-center pb-1"
              >
                <Plus className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
              </button>
            </span>
            <span className="hidden text-right font-[640] tabular-nums sm:block sm:max-lg:in-[.pila]:hidden">
              {pesos.format(item.price * quantities[item.id])}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex items-end justify-between gap-4 border-t-2 border-tinta pt-4 max-lg:in-[.pila]:gap-2 max-lg:in-[.pila]:pt-3" aria-live="polite">
        <p>
          <span className="block text-[15px] text-grafito">{isPaid ? "Venta registrada" : "Total"}</span>
          <span className="block text-[1.625rem] font-[720] leading-tight tracking-[-0.03em] tabular-nums sm:text-3xl max-lg:in-[.pila]:text-xl">{pesos.format(total)}</span>
        </p>
        <button
          type="button"
          disabled={total === 0}
          onClick={() => setIsPaid((prev) => !prev)}
          className={`pesa pesa-boton h-13 shrink-0 whitespace-nowrap px-4 pb-1 disabled:opacity-50 sm:px-5 max-lg:in-[.pila]:h-11 max-lg:in-[.pila]:px-3 max-lg:in-[.pila]:text-[15px] max-[359px]:in-[.pila]:px-2 max-[359px]:in-[.pila]:text-[13px] ${isPaid ? "" : "pesa-tinta"}`}
        >
          {isPaid ? "Nueva venta" : "Confirmar venta"}
        </button>
      </div>
    </div>
  );
}
