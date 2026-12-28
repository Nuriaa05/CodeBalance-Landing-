"use client";

import { useState, type ReactNode } from "react";
import { SERVICES } from "@/lib/services";
import { WEB_PARTS, createWebMessage, recommendWebPage, type WebPartId } from "@/lib/web-parts";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";
import { ToggleChip } from "./toggle-chip";
import { PagePreview } from "./web-preview";

const service = SERVICES.web;

export function WebBuilder({ children }: { children: ReactNode }) {
  const [parts, setParts] = useState<readonly WebPartId[]>(["secciones", "whatsapp"]);
  const recommended = recommendWebPage(parts);
  const message = createWebMessage(parts);

  const toggle = (id: WebPartId) =>
    setParts((prev) => (prev.includes(id) ? prev.filter((part) => part !== id) : [...prev, id]));

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Páginas web", "desde Resistencia,", "para todos lados."]}
        intro="Landing pages, sitios, tiendas online y desarrollos a medida. Marcá qué tiene que tener la tuya y mirá cómo se arma."
        controls={
          <div role="group" aria-label="Qué tiene que tener tu página" className="flex flex-wrap gap-2">
            {WEB_PARTS.map((part) => (
              <ToggleChip
                key={part.id}
                label={part.label}
                side={service.side}
                isOn={parts.includes(part.id)}
                onToggle={() => toggle(part.id)}
              />
            ))}
          </div>
        }
        stage={<PagePreview parts={parts} />}
        result={{ title: `Te conviene ${recommended.phrase}.`, detail: recommended.reason }}
        message={message}
        compareLabel="Comparar tipos"
      />
      <ServiceOptions
        service={service}
        title="Cuatro tipos de página, y cuándo va cada uno."
        recommendedId={recommended.id}
      />
      {children}
      <ServiceContact service={service} title="¿Armamos la tuya?" message={message} />
    </>
  );
}
