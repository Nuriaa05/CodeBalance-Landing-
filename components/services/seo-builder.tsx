"use client";

import { useState, type ReactNode } from "react";
import {
  EXAMPLE_CITY,
  EXAMPLE_OFFER,
  SEARCH_FIXES,
  buildSearchResult,
  createSeoMessage,
  recommendSeo,
  type SearchFixId,
} from "@/lib/search-result";
import { SERVICES } from "@/lib/services";
import { SearchPreview } from "./search-preview";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";
import { ToggleChip } from "./toggle-chip";

const service = SERVICES.presencia;
const MAX_LENGTH = 48;
const inputClass = "campo-frase min-w-[4ch] [field-sizing:content]";

export function SeoBuilder({ children }: { children: ReactNode }) {
  const [offer, setOffer] = useState("");
  const [city, setCity] = useState("");
  const [fixes, setFixes] = useState<readonly SearchFixId[]>([]);
  const subject = { offer, city };
  const recommended = recommendSeo(fixes);
  const message = createSeoMessage(subject, fixes);

  const toggle = (id: SearchFixId) =>
    setFixes((prev) => (prev.includes(id) ? prev.filter((fix) => fix !== id) : [...prev, id]));

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Que te busquen", "en Google", "y aparezcas vos."]}
        intro="Posicionamiento SEO: técnica, contenido y diseño. Contanos qué vendés, tocá qué arreglar y mirá cómo cambia tu resultado."
        controls={
          <>
            <p className="text-[1.375rem] font-[560] leading-[1.5] tracking-[-0.02em]">
              Vendo{" "}
              <input
                type="text"
                value={offer}
                maxLength={MAX_LENGTH}
                aria-label="Qué vendés"
                autoComplete="off"
                placeholder={EXAMPLE_OFFER}
                onChange={(event) => setOffer(event.target.value)}
                className={inputClass}
              />{" "}
              en{" "}
              <input
                type="text"
                value={city}
                maxLength={MAX_LENGTH}
                aria-label="En qué ciudad"
                autoComplete="off"
                placeholder={EXAMPLE_CITY}
                onChange={(event) => setCity(event.target.value)}
                className={inputClass}
              />
            </p>
            <div role="group" aria-label="Qué arreglar de tu resultado" className="mt-5 flex flex-wrap gap-2">
              {SEARCH_FIXES.map((fix) => (
                <ToggleChip
                  key={fix.id}
                  label={fix.label}
                  side={service.side}
                  isOn={fixes.includes(fix.id)}
                  onToggle={() => toggle(fix.id)}
                />
              ))}
            </div>
          </>
        }
        stage={<SearchPreview result={buildSearchResult(subject, fixes)} fixes={fixes} />}
        result={
          recommended
            ? { title: `Conviene empezar por ${recommended.phrase}.`, detail: recommended.reason }
            : {
                title: "Así se ve un resultado sin trabajar.",
                detail: "No dice qué vendés ni dónde. Tocá los arreglos y compará.",
              }
        }
        message={message}
        compareLabel="Comparar trabajos"
      />
      <ServiceOptions
        service={service}
        title="Tres trabajos para que te encuentren, y cuándo va cada uno."
        recommendedId={recommended?.id}
      />
      {children}
      <ServiceContact service={service} title="¿Empezamos por tu resultado?" message={message} />
    </>
  );
}
