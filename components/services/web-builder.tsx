"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";
import {
  BUSINESS_KINDS,
  WEB_PARTS,
  createWebMessage,
  recommendWebPage,
  type BusinessKindId,
  type WebPartId,
} from "@/lib/web-parts";
import type { ServiceBuilderProps } from "./service-builder";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";
import { ToggleChip } from "./toggle-chip";
import { PagePreview } from "./web-preview";

const service = SERVICES.web;

export function WebBuilder({ example, details }: ServiceBuilderProps) {
  const [parts, setParts] = useState<readonly WebPartId[]>(["secciones", "catalogo", "whatsapp"]);
  const [kind, setKind] = useState<BusinessKindId | null>(null);
  const recommended = recommendWebPage(parts);
  const message = createWebMessage(parts, kind);

  const toggle = (id: WebPartId) =>
    setParts((prev) => (prev.includes(id) ? prev.filter((part) => part !== id) : [...prev, id]));

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Páginas web", "desde Resistencia,", "para todos lados."]}
        intro="Landing pages, sitios, tiendas online y desarrollos a medida. Contanos qué tenés y mirá cómo se arma la tuya."
        controls={
          <>
            <p className="mb-4 text-[1.375rem] font-[560] leading-[1.5] tracking-[-0.02em]">
              Tengo{" "}
              <select
                value={kind ?? BUSINESS_KINDS[0].id}
                aria-label="Qué tipo de negocio tenés"
                onChange={(event) => setKind(event.target.value as BusinessKindId)}
                className="campo-frase"
              >
                {BUSINESS_KINDS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.phrase}
                  </option>
                ))}
              </select>
            </p>
            <div role="group" aria-label="Qué tiene que tener tu página" className="flex flex-wrap gap-2 sm:max-w-[23rem]">
              {WEB_PARTS.map((part) => (
                <ToggleChip
                  key={part.id}
                  label={part.label}
                  serviceId={service.id}
                  isOn={parts.includes(part.id)}
                  onToggle={() => toggle(part.id)}
                />
              ))}
            </div>
          </>
        }
        stage={<PagePreview kind={kind ?? BUSINESS_KINDS[0].id} parts={parts} />}
        result={{ title: `Te conviene ${recommended.phrase}.`, detail: recommended.reason }}
        message={message}
        compareLabel="Comparar tipos"
      />
      {example}
      <ServiceOptions
        service={service}
        title="Cuatro tipos de página, y cuándo va cada uno."
        recommendedId={recommended.id}
      />
      {details}
      <ServiceContact service={service} title="¿Armamos la tuya?" message={message} />
    </>
  );
}
