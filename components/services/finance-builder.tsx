"use client";

import { useState, type ReactNode } from "react";
import { analyzeSales, createFinanceMessage, describeSales, recommendFinance, type SalesInput } from "@/lib/break-even";
import { pesos } from "@/lib/format";
import { SERVICES } from "@/lib/services";
import { RangeField } from "./range-field";
import { SalesWall, WALL_CAPACITY } from "./sales-wall";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";

const service = SERVICES.finanzas;

export function FinanceBuilder({ children }: { children: ReactNode }) {
  const [input, setInput] = useState<SalesInput>({ price: 12000, unitCost: 7000, fixedCosts: 300000, sales: 80 });
  const analysis = analyzeSales(input);
  const message = createFinanceMessage(analysis);
  const update = (key: keyof SalesInput) => (value: number) => setInput((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Vendés bien.", "Ahora sabé", "cuánto te queda."]}
        intro="Precios, costos, proyecciones e impuestos, con una contadora en el equipo. Poné tus números y mirá desde qué venta empezás a ganar."
        controls={
          <div role="group" aria-label="Tus números" className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <RangeField
              label="Vendés a"
              display={pesos.format(input.price)}
              value={input.price}
              min={1000}
              max={100000}
              step={500}
              onChange={update("price")}
            />
            <RangeField
              label="Te cuesta"
              display={pesos.format(input.unitCost)}
              value={input.unitCost}
              min={0}
              max={100000}
              step={500}
              onChange={update("unitCost")}
            />
            <RangeField
              label="Gastos fijos al mes"
              display={pesos.format(input.fixedCosts)}
              value={input.fixedCosts}
              min={0}
              max={3000000}
              step={10000}
              onChange={update("fixedCosts")}
            />
            <RangeField
              label="Ventas al mes"
              display={String(input.sales)}
              value={input.sales}
              min={0}
              max={WALL_CAPACITY}
              step={1}
              onChange={update("sales")}
            />
          </div>
        }
        stage={<SalesWall analysis={analysis} sales={input.sales} />}
        result={describeSales(analysis, input.sales)}
        message={message}
        compareLabel="Ver qué hacemos"
      />
      <ServiceOptions
        service={service}
        title="Tres frentes de tus números, y cuándo va cada uno."
        recommendedId={recommendFinance(analysis).id}
      />
      {children}
      <ServiceContact
        service={service}
        title="¿Hacemos tus números?"
        message={message}
        note="Las cifras que pusiste arriba no van en el mensaje. Lo podés cambiar antes de enviarlo."
      />
    </>
  );
}
