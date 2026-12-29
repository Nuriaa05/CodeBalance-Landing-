"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXAMPLE_CITY,
  EXAMPLE_OFFER,
  SEARCH_FIXES,
  buildOtherResults,
  buildSearchResult,
  createSeoMessage,
  recommendSeo,
  type SearchFixId,
} from "@/lib/search-result";
import { SERVICES } from "@/lib/services";
import { SearchPreview } from "./search-preview";
import type { ServiceBuilderProps } from "./service-builder";
import { ServiceContact } from "./service-contact";
import { ServiceHero } from "./service-hero";
import { ServiceOptions } from "./service-options";
import { ToggleChip } from "./toggle-chip";

const service = SERVICES.presencia;
const MAX_LENGTH = 48;
/** Pausa entre un arreglo y otro. El recorrido completo dura menos de 5 segundos. */
const STEP_MS = 800;
const inputClass = "campo-frase min-w-[4ch] [field-sizing:content]";

export function SeoBuilder({ example, details }: ServiceBuilderProps) {
  const [offer, setOffer] = useState("");
  const [city, setCity] = useState("");
  const [fixes, setFixes] = useState<readonly SearchFixId[]>([]);
  const [isBefore, setIsBefore] = useState(false);
  // Hasta que la persona toca un arreglo, los que se ven son una demostración.
  const [isDemo, setIsDemo] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const [isSeen, setIsSeen] = useState(false);

  const subject = { offer, city };
  const picked = isDemo ? [] : fixes;
  const recommended = recommendSeo(picked);
  const message = createSeoMessage(subject, picked);

  useEffect(() => {
    if (!stageRef.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsSeen(true), { threshold: 0.35 });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isSeen || !isDemo || fixes.length === SEARCH_FIXES.length) return;
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => setFixes(SEARCH_FIXES.slice(0, isStill ? undefined : fixes.length + 1).map((fix) => fix.id)),
      isStill ? 0 : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [isSeen, isDemo, fixes]);

  // En el antes no hay nada arreglado: ni en el resultado ni en los botones.
  const shown = isBefore ? [] : fixes;

  const toggle = (id: SearchFixId) => {
    setIsDemo(false);
    setIsBefore(false);
    setFixes(shown.includes(id) ? shown.filter((fix) => fix !== id) : [...shown, id]);
  };

  const changeView = (nextIsBefore: boolean) => {
    setIsBefore(nextIsBefore);
    if (isDemo) setFixes(SEARCH_FIXES.map((fix) => fix.id));
  };

  return (
    <>
      <ServiceHero
        service={service}
        titleLines={["Que te busquen", "en Google", "y aparezcas vos."]}
        intro="Posicionamiento SEO: técnica, contenido y diseño. Escribí qué vendés y probá los arreglos."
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
                  serviceId={service.id}
                  isOn={shown.includes(fix.id)}
                  onToggle={() => toggle(fix.id)}
                />
              ))}
            </div>
          </>
        }
        stage={
          <div ref={stageRef} className="w-full lg:h-full">
            <SearchPreview
              result={buildSearchResult(subject, shown)}
              others={buildOtherResults(subject)}
              fixes={shown}
              isBefore={isBefore || (isDemo && fixes.length === 0)}
              onViewChange={changeView}
            />
          </div>
        }
        result={
          recommended
            ? { title: `Conviene empezar por ${recommended.phrase}.`, detail: recommended.reason }
            : {
                title: "Mismo negocio, otro resultado.",
                detail: "Sacá y poné arreglos para ver qué cambia cada uno.",
              }
        }
        message={message}
        compareLabel="Comparar trabajos"
      />
      <ServiceOptions
        service={service}
        title="Tres trabajos para que te encuentren."
        recommendedId={recommended?.id}
      />
      {example}
      {details}
      <ServiceContact service={service} title="¿Empezamos por tu resultado?" message={message} />
    </>
  );
}
