"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Diagnóstico y estrategia",
    description:
      "Analizamos tu negocio, tus objetivos y a quién le hablás, para definir el camino más directo entre lo que tenés hoy y lo que necesitás lograr.",
    outcome: "Un alcance claro, antes de escribir una línea de código.",
    tilt: -13,
  },
  {
    title: "Diseño y desarrollo",
    description:
      "Construimos la solución a medida: sitio, sistema, automatización o estrategia financiera. Con foco en que funcione, no solo en que se vea bien.",
    outcome: "Tu proyecto andando y listo para publicar.",
    tilt: -6,
  },
  {
    title: "Lanzamiento y acompañamiento",
    description:
      "Publicamos, medimos resultados y ajustamos. El trabajo no termina en el “listo”: seguimos optimizando para que siga dando resultado.",
    outcome: "Un equipo que se queda después de publicar.",
    tilt: 0,
  },
];

/** Barra que se nivela a medida que avanzan los pasos. */
function LevelingBeam({ tilt }: { tilt: number }) {
  return (
    <svg viewBox="0 0 420 190" className="w-full max-w-[30rem] overflow-visible" aria-hidden="true">
      <path d="M210 108 252 184H168Z" fill="#fff" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
      <g
        style={{
          transform: `rotate(${tilt}deg)`,
          transformOrigin: "210px 104px",
          transition: "transform 1100ms var(--salto)",
        }}
      >
        <rect x="10" y="97" width="400" height="13" rx="6.5" fill="#fff" />
        <rect x="26" y="37" width="104" height="60" rx="13" fill="var(--tinta)" />
        <text x="78" y="73" textAnchor="middle" fontSize="20" fontWeight="640" fill="#fff">
          Hoy
        </text>
        <rect x="262" y="37" width="132" height="60" rx="13" fill="var(--pomelo)" />
        <text x="328" y="73" textAnchor="middle" fontSize="20" fontWeight="640" fill="var(--tinta)">
          Tu objetivo
        </text>
      </g>
    </svg>
  );
}

/** Versión mínima para celular, donde la barra grande no entra al lado de los pasos. */
function StepLevel({ tilt }: { tilt: number }) {
  return (
    <svg viewBox="0 0 72 40" className="ml-auto w-[4.5rem] shrink-0 self-start overflow-visible lg:hidden" aria-hidden="true">
      <path d="M36 23 44 38H28Z" fill="#fff" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <g
        style={{
          transform: `rotate(${tilt}deg)`,
          transformOrigin: "36px 21px",
          transition: "transform 1100ms var(--salto)",
        }}
      >
        <rect y="19" width="72" height="4" rx="2" fill="#fff" />
        <rect x="4" y="7" width="17" height="12" rx="3" fill="var(--tinta)" />
        <rect x="51" y="7" width="17" height="12" rx="3" fill="var(--pomelo)" />
      </g>
    </svg>
  );
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveStep(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-46% 0px -46% 0px" }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="proceso"
      className="nivela-seccion bg-azul pb-20 pt-[calc(clamp(40px,9vw,130px)+2rem)] text-white lg:pb-28"
    >
      <div className="contenedor grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="titular titulo-seccion">Tres pasos hasta el equilibrio.</h2>
          <div className="mt-10 hidden lg:mt-16 lg:block">
            <LevelingBeam tilt={steps[activeStep].tilt} />
          </div>
        </div>

        <ol ref={listRef}>
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <li
                key={step.title}
                className={`border-t-2 border-white/25 py-9 transition-opacity duration-500 lg:flex lg:min-h-[min(26rem,56svh)] lg:flex-col lg:justify-center lg:py-12 ${
                  isActive ? "" : "lg:opacity-75"
                }`}
              >
                <h3 className="flex items-baseline gap-4 text-[1.625rem] font-[720] leading-[1.08] tracking-[-0.03em] [font-stretch:106%] lg:text-[2.25rem]">
                  <span className="font-mono text-lg font-medium tabular-nums tracking-normal lg:text-xl">{index + 1}</span>
                  {step.title}
                  <StepLevel tilt={steps[activeStep >= index ? index : Math.max(index - 1, 0)].tilt} />
                </h3>
                <p className="bajada mt-4 max-w-[34rem] text-pretty lg:pl-7">{step.description}</p>
                <p className="mt-4 max-w-[34rem] font-[640] lg:pl-7">{step.outcome}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
