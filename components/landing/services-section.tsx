"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { NeedSide } from "@/lib/brief";
import { ServiceDemo, type ServiceDemoId } from "./service-demos";
import { WhatsAppIcon } from "./whatsapp";
import { WhatsAppLink } from "./whatsapp-link";

type Service = { name: string; description: string };

const pillars: Array<{
  id: string;
  problem: string;
  title: string;
  summary: string;
  side: NeedSide;
  demo: ServiceDemoId;
  services: Service[];
}> = [
  {
    id: "web",
    problem: "Vendo por mensajes y se me escapan pedidos",
    title: "Desarrollo web",
    summary: "Sitios y tiendas pensados para presentar, vender y convertir con claridad.",
    side: "codigo",
    demo: "compra",
    services: [
      {
        name: "Landing page",
        description: "Una sola página que presenta tu producto o servicio y lleva a una acción concreta.",
      },
      {
        name: "Sitio multipage",
        description: "Varias páginas conectadas para negocios que tienen más de una historia que contar.",
      },
      {
        name: "E-commerce",
        description: "Tienda con catálogo, carrito, checkout y medios de pago integrados, lista para vender.",
      },
      {
        name: "Sitio a medida",
        description: "Para cuando el proyecto necesita funciones, integraciones o flujos propios del negocio.",
      },
    ],
  },
  {
    id: "sistemas",
    problem: "Llevo todo en un Excel y un cuaderno",
    title: "Sistemas y automatización",
    summary: "Herramientas internas, flujos y datos para ordenar la operación diaria.",
    side: "codigo",
    demo: "stock",
    services: [
      {
        name: "Sistemas de gestión",
        description: "Paneles y herramientas para organizar información, usuarios y operaciones del día a día.",
      },
      {
        name: "Automatización de procesos",
        description: "Conectamos herramientas y flujos para sacarte tareas repetitivas y reducir errores.",
      },
      {
        name: "Bases de datos",
        description: "Diseño, integración y mantenimiento de datos ordenados y listos para crecer con tu sistema.",
      },
    ],
  },
  {
    id: "presencia",
    problem: "Me buscan en Google y aparece otro",
    title: "Presencia digital",
    summary: "Diseño, integración y SEO para mejorar cómo se ve y cómo se encuentra tu marca.",
    side: "negocio",
    demo: "buscador",
    services: [
      {
        name: "SEO",
        description: "Optimización técnica y de contenido para subir en los buscadores y llegar a más clientes.",
      },
      {
        name: "Diseño e integración",
        description: "Diseño coherente con tu marca, sumado a tu sitio o sistema sin romper lo que ya funciona.",
      },
    ],
  },
  {
    id: "finanzas",
    problem: "Vendo bien, pero no sé cuánto gano",
    title: "Estrategia financiera",
    summary: "Planificación y control para crecer con decisiones basadas en información real.",
    side: "negocio",
    demo: "precio",
    services: [
      {
        name: "Precios y rentabilidad",
        description: "Determinación de precios, presupuestos y análisis de qué te deja plata y qué no.",
      },
      {
        name: "Control y proyección",
        description: "Herramientas de control, proyecciones financieras y planificación estratégica.",
      },
      {
        name: "Impuestos",
        description: "Manejo impositivo de monotributistas y responsables inscriptos (persona física).",
      },
    ],
  },
  {
    id: "marketing",
    problem: "Mi marca no la conoce casi nadie",
    title: "Marketing",
    summary: "Estrategias para atraer clientes, mejorar tu posicionamiento y aumentar las conversiones.",
    side: "negocio",
    demo: "anuncios",
    services: [
      {
        name: "Publicidad digital",
        description: "Campañas orientadas a resultados, con creatividad y análisis para atraer clientes.",
      },
      {
        name: "Posicionamiento de marca",
        description: "Una estrategia para que te reconozcan y te elijan cuando llega el momento de comprar.",
      },
    ],
  },
];

export function ServicesSection() {
  const [openId, setOpenId] = useState(pillars[0].id);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());

  const open = (id: string) => {
    if (id === openId) return;
    setOpenId(id);

    // En mobile, al cerrarse el panel de arriba la frase elegida puede quedar fuera de pantalla.
    window.requestAnimationFrame(() => {
      const top = buttonRefs.current.get(id)?.getBoundingClientRect().top ?? 0;
      if (top < 80) window.scrollBy({ top: top - 96, behavior: "instant" });
    });
  };

  return (
    <section id="servicios" className="bg-white py-20 lg:py-32">
      <div className="contenedor">
        <div className="sube max-w-[52rem]">
          <h2 className="titular titulo-seccion">¿Qué te está frenando?</h2>
          <p className="bajada mt-5 max-w-[36rem] text-grafito">
            Elegí la frase que más se parece a tu día y probá con qué lo resolvemos.
          </p>
        </div>

        <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[repeat(5,auto)_1fr] lg:gap-x-14">
          {pillars.map((pillar) => {
            const isOpen = pillar.id === openId;
            const isBusiness = pillar.side === "negocio";

            return (
              <div key={pillar.id} className="contents">
                <h3 className="border-t-2 border-tinta/12 lg:col-start-1">
                  <button
                    ref={(node) => {
                      if (node) buttonRefs.current.set(pillar.id, node);
                      else buttonRefs.current.delete(pillar.id);
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${pillar.id}`}
                    onClick={() => open(pillar.id)}
                    className="group flex w-full items-center gap-4 py-5 text-left lg:min-h-[5.75rem]"
                  >
                    <span
                      className={`flex-1 text-[1.375rem] leading-[1.12] tracking-[-0.025em] transition-[font-weight,color] duration-300 ease-suave text-balance lg:text-[1.5rem] ${
                        isOpen
                          ? "font-[720] text-tinta"
                          : "font-[460] text-grafito group-hover:text-tinta"
                      }`}
                    >
                      {pillar.problem}
                    </span>
                    <span
                      className={`pesa grid h-10 w-10 shrink-0 place-items-center pb-1 transition-transform duration-500 ease-salto ${
                        isOpen ? `rotate-0 ${isBusiness ? "pesa-negocio" : ""}` : "pesa-clara group-hover:-rotate-12"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus
                        className={`h-5 w-5 transition-transform duration-500 ease-salto ${isOpen ? "rotate-45" : ""}`}
                        strokeWidth={2.6}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={`panel-${pillar.id}`}
                  hidden={!isOpen}
                  className="aparece pb-8 lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:pb-0"
                >
                  <div
                    className={`grid place-items-center rounded-[1.75rem] px-4 py-8 sm:px-8 sm:py-10 lg:min-h-[25rem] ${
                      isBusiness ? "bg-pomelo" : "bg-azul"
                    }`}
                  >
                    <ServiceDemo id={pillar.demo} />
                  </div>

                  <div className="mt-7 flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
                    <div className="max-w-[27rem]">
                      <p className="text-2xl font-[720] tracking-[-0.025em] [font-stretch:106%]">{pillar.title}</p>
                      <p className="mt-1.5 text-grafito text-pretty">{pillar.summary}</p>
                    </div>
                    <Button asChild size="sm" variant={isBusiness ? "negocio" : "codigo"}>
                      <WhatsAppLink
                        message={`Hola, quiero consultar por ${pillar.title}. Mi situación: “${pillar.problem}”.`}
                        label={`Consultar por ${pillar.title}`}
                        location="services_section"
                        service={pillar.title}
                      >
                        <WhatsAppIcon />
                        Consultar por esto
                      </WhatsAppLink>
                    </Button>
                  </div>

                  <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {pillar.services.map((service) => (
                      <div key={service.name}>
                        <dt className="font-[640]">{service.name}</dt>
                        <dd className="mt-1 text-[15px] leading-relaxed text-grafito text-pretty">
                          {service.description}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
