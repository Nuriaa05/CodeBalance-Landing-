"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectStages } from "./project-stages";

const steps = [
  {
    title: "Diagnóstico y estrategia",
    description:
      "Analizamos tu negocio, tus objetivos y a quién le hablás, para definir el camino más directo entre lo que tenés hoy y lo que necesitás lograr.",
    outcome: "Un alcance claro, antes de escribir una línea de código.",
  },
  {
    title: "Diseño y desarrollo",
    description:
      "Construimos la solución a medida: sitio, sistema, automatización o estrategia financiera. Con foco en que funcione, no solo en que se vea bien.",
    outcome: "Tu proyecto andando y listo para publicar.",
  },
  {
    title: "Lanzamiento y acompañamiento",
    description:
      "Publicamos, medimos resultados y ajustamos. El trabajo no termina en el “listo”: seguimos optimizando para que siga dando resultado.",
    outcome: "Un equipo que se queda después de publicar.",
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<0 | 1 | 2>(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    // En celular el dibujo queda fijo arriba: el paso activo es el que se lee debajo de él.
    const isNarrow = window.matchMedia("(width < 48rem)");
    let observer: IntersectionObserver | undefined;

    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActiveStep(items.indexOf(entry.target) as 0 | 1 | 2);
          }
        },
        { rootMargin: isNarrow.matches ? "-64% 0px -28% 0px" : "-46% 0px -46% 0px" }
      );
      items.forEach((item) => observer?.observe(item));
    };

    observe();
    isNarrow.addEventListener("change", observe);
    return () => {
      isNarrow.removeEventListener("change", observe);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      id="proceso"
      className="nivela-seccion bg-azul pb-20 pt-[calc(clamp(40px,9vw,130px)+2rem)] text-white lg:pb-28"
    >
      <div className="contenedor md:grid md:grid-cols-2 md:gap-10 lg:gap-20">
        <div className="max-lg:contents lg:sticky lg:top-28 lg:self-start">
          <h2 className="titular titulo-seccion md:max-lg:col-span-2">Del plano a publicado, en&nbsp;tres pasos.</h2>
          <div className="sticky top-[4.5rem] z-10 -mx-[clamp(1.25rem,4vw,3rem)] mt-6 bg-azul pb-3 pt-4 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-6 after:bg-linear-to-b after:from-azul after:to-transparent md:top-24 md:mx-0 md:mt-0 md:self-start md:p-0 md:after:hidden lg:static lg:mt-10">
            <ProjectStages
              stage={activeStep}
              className="mx-auto h-[min(34svh,17rem)] max-w-full md:mx-0 md:h-auto md:max-h-[calc(100svh-7rem)] md:w-full md:max-w-[31rem] lg:max-h-[calc(100svh-25rem)]"
            />
          </div>
        </div>

        <ol ref={listRef} className="max-md:mt-6">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <li
                key={step.title}
                className={`border-t-2 py-9 transition-colors duration-500 md:flex md:min-h-[min(26rem,56svh)] md:flex-col md:justify-center lg:py-12 ${
                  isActive ? "border-white" : "border-white/25"
                }`}
              >
                <h3 className="flex items-start gap-3.5 text-[1.625rem] font-[720] leading-[1.08] tracking-[-0.03em] [font-stretch:106%] lg:text-[2.25rem]">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border-2 border-white font-mono text-lg font-medium leading-none tracking-normal transition-colors duration-500 lg:h-11 lg:w-11 lg:rounded-xl lg:text-xl ${
                      isActive ? "bg-white text-azul" : ""
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step.title}</span>
                </h3>
                <p className="bajada mt-4 max-w-[34rem] text-pretty lg:pl-[3.625rem]">{step.description}</p>
                <p className="mt-4 max-w-[34rem] font-[640] lg:pl-[3.625rem]">{step.outcome}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
