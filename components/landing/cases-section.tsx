"use client";

import { useCallback, useState, type JSX } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CheckoutVisual, MedicalSiteVisual, PhoneCasesVisual, StockVisual } from "./case-visuals";
import { VideoDialog, type ProjectVideo } from "./video-dialog";
import { WhatsAppIcon } from "./whatsapp";
import { WhatsAppLink } from "./whatsapp-link";

type Case = {
  id: string;
  client: string;
  work: string;
  result: string;
  quote: string;
  author: string;
  role: string;
  action: { kind: "link"; label: string; href: string } | { kind: "video"; label: string; videoId: string };
  Visual: () => JSX.Element;
  tone: string;
  buttonVariant: "clara" | "tinta";
};

const cases: Case[] = [
  {
    id: "masedo",
    client: "Dr. Masedo Carlos Dante",
    work: "Sitio institucional",
    result: "Más consultas agendadas desde la web",
    // TODO: pendiente de confirmación del cliente
    quote: "La web transmite exactamente la seriedad que buscaba para mi consultorio.",
    author: "Dr. Masedo Carlos Dante",
    role: "Cirujano",
    action: { kind: "link", label: "Visitar el sitio", href: "https://drmasedo.com/" },
    Visual: MedicalSiteVisual,
    tone: "bg-azul text-white",
    buttonVariant: "clara",
  },
  {
    id: "neutron",
    client: "Neutron Tecnología SAS",
    work: "Marketing y presencia digital",
    result: "Mayor presencia digital",
    // TODO: pendiente de confirmación del cliente
    quote:
      "Con CodeBalance mejoramos muchísimo nuestra presencia digital. Se nota en cómo nos encuentran los clientes ahora.",
    author: "Gustavo González",
    role: "Dueño",
    action: { kind: "link", label: "Ver el Instagram", href: "https://www.instagram.com/nraccesoriosok/" },
    Visual: PhoneCasesVisual,
    tone: "bg-pomelo text-tinta",
    buttonVariant: "tinta",
  },
  {
    id: "stock",
    client: "Sistema administrativo de stock",
    work: "Sistema de gestión",
    result: "Gestión de stock más ágil",
    // TODO: pendiente de confirmación del cliente
    quote:
      "El sistema nos simplificó la gestión de stock. Lo que antes llevaba varios pasos, ahora es mucho más directo.",
    author: "Johanna Gomez",
    role: "Sistema de stock",
    action: { kind: "video", label: "Verlo en uso", videoId: "3Svtx7zdaRU" },
    Visual: StockVisual,
    tone: "bg-cielo text-tinta",
    buttonVariant: "tinta",
  },
  {
    id: "lozano",
    client: "Lozano Congelados",
    work: "Sistema de gestión",
    result: "Menos tiempo perdido en tareas manuales",
    // TODO: pendiente de confirmación del cliente
    quote:
      "Nos entendieron perfecto lo que necesitábamos para el día a día del local. El sistema nos hizo la vida mucho más simple.",
    author: "Ivonne Vignudo",
    role: "Dueña",
    action: { kind: "video", label: "Verlo en uso", videoId: "xLqZuCoOkx8" },
    Visual: CheckoutVisual,
    tone: "bg-tinta text-white",
    buttonVariant: "clara",
  },
];

const upcoming = [
  { name: "Chaco Implantes", work: "Sitio institucional" },
  { name: "Neutron Tecnología SAS", work: "E-commerce a medida" },
];

export function CasesSection() {
  const [video, setVideo] = useState<ProjectVideo | null>(null);
  const closeVideo = useCallback(() => setVideo(null), []);

  return (
    <section id="trabajos" className="bg-white pb-20 pt-8 lg:pb-32 lg:pt-12">
      <div className="contenedor">
        <div className="sube max-w-[56rem]">
          <h2 className="titular titulo-seccion">Esto ya está funcionando.</h2>
          <p className="bajada mt-5 max-w-[38rem] text-grafito">
            Cuatro proyectos en producción, con lo que dicen quienes los encargaron.
          </p>
        </div>

        {/* En pantallas grandes cada trabajo se apila sobre el anterior al bajar. */}
        <ul className="mt-10 grid gap-5 lg:mt-16 lg:gap-8">
          {cases.map(({ Visual, action, ...item }, index) => (
            <li
              key={item.id}
              className="lg:[@media(min-height:38rem)]:sticky"
              style={{ top: `calc(5.5rem + ${index * 14}px)` }}
            >
              <article
                className={`group grid gap-9 rounded-[1.75rem] p-6 sm:p-10 lg:min-h-[min(34rem,calc(100svh-9.5rem))] lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:p-14 ${item.tone}`}
              >
                <div className="flex h-full flex-col">
                  <h3 className="text-2xl font-[720] tracking-[-0.025em] [font-stretch:106%]">{item.client}</h3>
                  <p className="mt-1 opacity-85">{item.work}</p>
                  <blockquote className="mt-7 lg:my-auto lg:py-7">
                    <p className="text-[1.5rem] font-[560] leading-[1.18] tracking-[-0.025em] text-pretty sm:text-[1.875rem] lg:text-[2.125rem]">
                      “{item.quote}”
                    </p>
                    <footer className="mt-5">
                      <p className="font-[640]">
                        {item.author}
                        <span className="font-normal opacity-85">, {item.role}</span>
                      </p>
                    </footer>
                  </blockquote>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-0">
                    {action.kind === "link" ? (
                      <Button asChild variant={item.buttonVariant}>
                        <a href={action.href} target="_blank" rel="noopener noreferrer">
                          {action.label}
                          <ArrowUpRight className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                        </a>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant={item.buttonVariant}
                        onClick={() => setVideo({ title: item.client, videoId: action.videoId })}
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        {action.label}
                      </Button>
                    )}
                    <p className="max-w-[14rem] text-[15px] leading-snug">{item.result}</p>
                  </div>
                </div>
                <div className="min-w-0">
                  <Visual />
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 lg:mt-24 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div>
            <p className="font-[640]">En desarrollo ahora</p>
            <ul className="mt-3">
              {upcoming.map((project) => (
                <li
                  key={project.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 border-t-2 border-tinta/12 py-4"
                >
                  <span className="text-xl font-[640] tracking-[-0.02em]">{project.name}</span>
                  <span className="text-grafito">{project.work}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pb-4">
            <p className="titular text-[2rem] lg:text-[2.75rem]">¿El próximo es el tuyo?</p>
            <Button asChild className="mt-5">
              <WhatsAppLink
                message="Hola, vi sus trabajos y quiero contarles sobre mi proyecto."
                label="Contanos tu proyecto"
                location="cases_section"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Contanos tu proyecto
              </WhatsAppLink>
            </Button>
          </div>
        </div>
      </div>

      <VideoDialog video={video} onClose={closeVideo} />
    </section>
  );
}
