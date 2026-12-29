import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/landing/whatsapp";
import { WhatsAppLink } from "@/components/landing/whatsapp-link";
import { Button } from "@/components/ui/button";
import type { Service } from "@/lib/services";
import { SERVICE_TONES } from "./tone";

type ServiceHeroProps = {
  service: Service;
  /** Renglones del título, ya cortados para que no queden palabras sueltas. */
  titleLines: readonly string[];
  intro: string;
  controls: ReactNode;
  /** Muestra que se apoya en el piso y crece hacia arriba. */
  stage: ReactNode;
  result: { title: string; detail: string };
  message: string;
  compareLabel: string;
};

export function ServiceHero({
  service,
  titleLines,
  intro,
  controls,
  stage,
  result,
  message,
  compareLabel,
}: ServiceHeroProps) {
  const tone = SERVICE_TONES[service.id];

  return (
    <section
      id="inicio"
      className={`flex flex-col overflow-x-clip pt-[4.5rem] lg:min-h-[calc(100svh-5.5rem)] ${tone.hero}`}
    >
      <div className="contenedor grid flex-1 grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 pt-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pt-8">
        <div className="lg:pb-12">
          <nav aria-label="Ruta" className="text-[15px]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="inline-block py-1.5 underline decoration-1 underline-offset-4 hover:decoration-2">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{service.name}</li>
            </ol>
          </nav>

          <h1 className="titular mt-4 text-[clamp(1.8rem,9.1vw,4rem)] lg:text-[clamp(3rem,min(4.9vw,10svh),4.5rem)]">
            {titleLines.map((line, index) => (
              // El espacio separa los renglones para quien lee sin ver el corte.
              <span key={line} className="block">
                {line}
                {index < titleLines.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="bajada mt-5 max-w-[34rem] opacity-90">{intro}</p>

          <div className="mt-6 max-w-[36rem]">{controls}</div>
        </div>

        <div className="flex items-end lg:h-[clamp(28rem,60svh,31rem)] lg:self-end">{stage}</div>
      </div>

      <div className="border-t-[3px] border-tinta bg-white text-tinta [--ring:var(--azul)]">
        <div className="contenedor flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-6">
          <div aria-live="polite" className="lg:max-w-[42rem]">
            <p className="text-2xl font-[720] tracking-[-0.025em] text-balance [font-stretch:106%]">{result.title}</p>
            <p className="mt-1 text-grafito text-pretty">{result.detail}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild variant={service.side}>
              <WhatsAppLink
                message={message}
                label={`Pedir presupuesto de ${service.name}`}
                location={`${service.id}_page_builder`}
                service={service.name}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Pedir presupuesto
              </WhatsAppLink>
            </Button>
            <a
              href="#opciones"
              className="inline-flex items-center gap-1.5 py-2 font-[640] underline decoration-2 underline-offset-[6px] hover:decoration-azul"
            >
              {compareLabel}
              <ArrowDown className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
