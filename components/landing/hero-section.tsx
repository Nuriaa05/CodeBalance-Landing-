"use client";

import { useCallback, useEffect, useRef } from "react";
import { ArrowDown, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  INTRO_NEEDS,
  NEEDS,
  createBriefMessage,
  getBalanceState,
  type BalanceState,
  type NeedId,
  type NeedSide,
} from "@/lib/brief";
import { BalanceScale } from "./balance-scale";
import { useBrief } from "./brief-context";
import { WhatsAppIcon } from "./whatsapp";
import { WhatsAppLink } from "./whatsapp-link";

const INTRO_START_MS = 350;
const INTRO_GAP_MS = 520;
const WORD_TILT_DEG = 5;
const DEFAULT_MESSAGE = "Hola, quiero contarles sobre mi proyecto.";
const INTRO_DETAIL = "Así trabajamos. Ahora probá vos: tocá lo que necesita tu negocio.";

const statusByState: Record<BalanceState, { title: string; detail: string }> = {
  vacia: {
    title: "¿Qué necesita tu negocio?",
    detail: "Apoyá una pesa de cada lado y mirá qué pasa.",
  },
  codigo: {
    title: "Falta negocio",
    detail: "Ya hay herramienta. Falta quien la encuentre y que los números cierren.",
  },
  negocio: {
    title: "Falta código",
    detail: "Ya hay estrategia. Falta la herramienta que la sostenga.",
  },
  equilibrio: {
    title: "En equilibrio",
    detail: "Cada parte sostiene a la otra. Así trabajamos.",
  },
};

function NeedToggles({
  side,
  title,
  needs,
  onToggle,
}: {
  side: NeedSide;
  title: string;
  needs: readonly NeedId[];
  onToggle: (id: NeedId) => void;
}) {
  const isBusiness = side === "negocio";

  return (
    <div role="group" aria-label={title} className={isBusiness ? "md:text-right" : ""}>
      <p className="mb-2.5 text-[15px] font-[640]" aria-hidden="true">
        {title}
      </p>
      <div className={`flex flex-wrap gap-1.5 sm:gap-2 ${isBusiness ? "md:justify-end" : ""}`}>
        {NEEDS.filter((need) => need.side === side).map((need) => {
          const isOn = needs.includes(need.id);
          const Icon = isOn ? Check : Plus;
          const onClass = isBusiness ? "pesa-negocio" : "";

          return (
            <button
              key={need.id}
              type="button"
              aria-pressed={isOn}
              onClick={() => onToggle(need.id)}
              className={`pesa pesa-boton inline-flex h-11 items-center gap-1 px-2.5 pb-1 text-[14px] sm:gap-1.5 sm:px-3 sm:text-[15px] ${
                isOn ? onClass : "pesa-clara"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
              {need.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HeroSection() {
  const { needs, touched, seed, toggle } = useBrief();
  const wordRef = useRef<HTMLSpanElement>(null);
  const touchedRef = useRef(touched);
  const balance = getBalanceState(needs);
  const status = statusByState[balance];
  const detail = !touched && balance === "equilibrio" ? INTRO_DETAIL : status.detail;
  const hasChoice = touched && needs.length > 0;
  const message = hasChoice ? createBriefMessage({ needs }) : DEFAULT_MESSAGE;

  useEffect(() => {
    touchedRef.current = touched;
  }, [touched]);

  useEffect(() => {
    const timers = INTRO_NEEDS.map((id, index) =>
      window.setTimeout(() => {
        if (!touchedRef.current) seed(id);
      }, INTRO_START_MS + index * INTRO_GAP_MS)
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [seed]);

  const handleTilt = useCallback((tilt: number) => {
    if (wordRef.current) {
      wordRef.current.style.transform = `rotate(${(tilt * WORD_TILT_DEG).toFixed(3)}deg)`;
    }
  }, []);

  const handleToggle = useCallback((id: NeedId) => toggle(id, "balanza"), [toggle]);

  const hasWeb = needs.includes("web") || needs.includes("tienda") || needs.includes("sistema");
  const hasMarketing = needs.includes("marketing") || needs.includes("seo");
  const hasNumbers = needs.includes("finanzas");

  return (
    <section id="inicio" className="relative flex flex-col overflow-hidden bg-cielo pt-[4.5rem] md:min-h-[calc(100svh-5.5rem)]">
      <div className="contenedor relative z-10 grid flex-1 content-center gap-x-10 gap-y-7 pt-6 md:pb-6 xl:grid-cols-[minmax(0,1fr)_25rem] xl:content-end">
        <h1 className="titular text-[clamp(2.1rem,11vw,4.5rem)] md:text-[clamp(3.9rem,min(6.6vw,12svh),6.05rem)] xl:col-span-2 xl:col-start-1 xl:row-start-1">
          <span className="block md:whitespace-nowrap">
            <span className="palabra" data-cargada={hasWeb}>
              Tu web,
            </span>{" "}
            <br className="md:hidden" />
            <span className="palabra" data-cargada={hasMarketing}>
              tu marketing
            </span>
          </span>{" "}
          <span className="block">
            <span className="palabra" data-cargada={hasNumbers}>
              y tus números,
            </span>
          </span>{" "}
          <span className="block">
            en{" "}
            <span ref={wordRef} className="inline-block origin-center">
              equilibrio.
            </span>
          </span>
        </h1>

        <div className="xl:col-start-2 xl:row-start-1 xl:self-end xl:[@media(max-height:50rem)]:-mb-10">
          <p className="bajada max-w-[34rem] text-tinta/85">
            Dos desarrolladores y una contadora en el mismo equipo. Hacemos tu sitio o sistema, traemos
            clientes y ordenamos las finanzas.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-6">
            <Button asChild className="max-sm:px-3.5">
              <WhatsAppLink
                message={message}
                label="Contanos tu proyecto"
                location="hero_section"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Contanos tu proyecto
              </WhatsAppLink>
            </Button>
            <a
              href="#trabajos"
              className="inline-flex items-center gap-1.5 py-2 font-[640] underline decoration-2 underline-offset-[6px] hover:decoration-azul"
            >
              Ver trabajos
              <ArrowDown className="h-4 w-4 max-sm:hidden" strokeWidth={2.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="contenedor">
        <BalanceScale needs={needs} onRemove={handleToggle} onTilt={handleTilt} />
      </div>

      {/* El piso sobre el que se apoya la balanza. */}
      <div className="relative z-10 border-t-[3px] border-tinta bg-white">
        <div className="contenedor grid gap-5 pb-4 pt-6 md:grid-cols-[1fr_minmax(16rem,22rem)_1fr] md:gap-x-8 md:gap-y-2">
          <NeedToggles side="codigo" title="Código" needs={needs} onToggle={handleToggle} />
          <div className="order-first text-center md:order-none" aria-live="polite">
            <p className="text-xl font-[720] tracking-[-0.02em] [font-stretch:108%]">{status.title}</p>
            <p className="mx-auto mt-1 max-w-[21rem] text-[15px] leading-snug text-grafito text-pretty min-h-[2.75em]">
              {detail}
            </p>
          </div>
          <NeedToggles side="negocio" title="Negocio" needs={needs} onToggle={handleToggle} />
          {/* El lugar queda reservado para que nada se mueva al aparecer el botón. */}
          <div className="flex min-h-11 md:col-start-2 md:justify-center">
            {hasChoice && (
              <Button asChild size="sm" className="cae max-md:w-full">
                <WhatsAppLink message={message} label="Pedir presupuesto por esto" location="hero_scale">
                  <WhatsAppIcon />
                  Pedir presupuesto por esto
                </WhatsAppLink>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
