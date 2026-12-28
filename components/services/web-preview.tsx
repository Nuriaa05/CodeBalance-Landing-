"use client";

import { ShoppingCart } from "lucide-react";
import { WhatsAppIcon } from "@/components/landing/whatsapp";
import { pesos } from "@/lib/format";
import type { WebPartId } from "@/lib/web-parts";
import { Slot } from "./slot";

const products = [
  { id: "a", price: 8500, tone: "bg-azul" },
  { id: "b", price: 12000, tone: "bg-pomelo" },
  { id: "c", price: 6200, tone: "bg-tinta" },
];
const hours = ["9:00", "10:30", "12:00"];

/** Página de muestra. Es decorativa: el resultado también se dice en texto. */
export function PagePreview({ parts }: { parts: readonly WebPartId[] }) {
  const has = (id: WebPartId) => parts.includes(id);

  return (
    <div
      aria-hidden="true"
      className="relative flex max-h-full w-full flex-col rounded-t-[1.25rem] border-[3px] border-b-0 border-tinta bg-white p-2.5 pb-3 text-[13px] leading-none text-tinta"
    >
      <div className="flex h-7 shrink-0 items-center gap-1.5 px-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-tinta/20" />
        <span className="mx-auto pr-10 text-grafito">tunegocio.com</span>
      </div>

      <div className="mt-1 flex h-9 shrink-0 items-center gap-3 px-1.5">
        <span className="whitespace-nowrap text-[15px] font-[720] tracking-[-0.03em]">Tu negocio</span>
        <span
          className={`flex gap-3 text-grafito transition-opacity duration-300 ${has("secciones") ? "" : "opacity-0"}`}
        >
          <span>Servicios</span>
          <span className="max-[389px]:hidden">Nosotros</span>
          <span className="max-sm:hidden lg:max-xl:hidden">Contacto</span>
        </span>
        <span className="ml-auto flex items-center gap-2.5">
          {has("usuarios") && <span className="cae rounded-lg bg-tinta px-2.5 py-1.5 font-[640] text-white">Ana</span>}
          {has("pagos") && <ShoppingCart className="cae h-[18px] w-[18px]" strokeWidth={2.2} />}
        </span>
      </div>

      <div className="mt-1 flex min-h-[3.75rem] flex-[0_1_8rem] items-center justify-between gap-4 rounded-xl bg-cielo px-4">
        <span className="max-w-[11rem] text-lg font-[720] leading-[1.05] tracking-[-0.03em] sm:text-xl">
          Lo que hacés, en una frase
        </span>
        <span className="rounded-lg bg-azul px-3 py-2.5 font-[640] text-white">Consultar</span>
      </div>

      <Slot isOn={has("catalogo")}>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {products.map((product) => (
            <div key={product.id} className="rounded-xl bg-algodon p-1.5">
              <div className={`h-10 rounded-lg ${product.tone}`} />
              <p className="px-0.5 pb-0.5 pt-2 font-[640] tabular-nums">{pesos.format(product.price)}</p>
            </div>
          ))}
        </div>
      </Slot>

      <Slot isOn={has("pagos")}>
        <div className="mt-2 flex h-11 items-center justify-between rounded-xl bg-algodon pl-3.5 pr-1.5">
          <span className="text-grafito">
            2 productos, <strong className="font-[640] tabular-nums text-tinta">{pesos.format(20500)}</strong>
          </span>
          <span className="rounded-lg bg-tinta px-3.5 py-2.5 font-[640] text-white">Pagar</span>
        </div>
      </Slot>

      <Slot isOn={has("turnos")}>
        <div className="mt-2 flex h-11 items-center gap-1.5 rounded-xl bg-algodon pl-3.5 pr-1.5">
          <span className="mr-auto text-grafito">Martes 14</span>
          {hours.map((hour, index) => (
            <span
              key={hour}
              className={`rounded-lg px-2.5 py-2.5 font-[640] tabular-nums ${index === 1 ? "bg-pomelo" : "bg-white"}`}
            >
              {hour}
            </span>
          ))}
        </div>
      </Slot>

      <Slot isOn={has("usuarios")}>
        <div className="mt-2 flex h-11 items-center gap-2.5 rounded-xl bg-algodon px-3.5">
          <span className="font-[640]">Hola, Ana.</span>
          <span className="text-grafito">Tu pedido está en camino</span>
        </div>
      </Slot>

      <Slot isOn={has("whatsapp")}>
        <div className="mt-2 flex h-11 items-center justify-end gap-2.5 pr-1.5">
          <span className="text-grafito">¿Dudas? Escribinos</span>
          <span
            className={`grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white transition-transform delay-150 duration-500 ease-salto ${
              has("whatsapp") ? "scale-100" : "scale-0"
            }`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </span>
        </div>
      </Slot>
    </div>
  );
}
