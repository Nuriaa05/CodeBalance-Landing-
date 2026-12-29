import { ArrowUpRight } from "lucide-react";
import { MedicalSiteVisual } from "@/components/landing/case-visuals";
import { ServiceDetails } from "@/components/services/service-details";
import { ServiceExample } from "@/components/services/service-example";
import { ServiceShell, createServiceMetadata } from "@/components/services/service-shell";
import { WebBuilder } from "@/components/services/web-builder";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services";

const service = SERVICES.web;

export const metadata = createServiceMetadata(service);

const included = [
  {
    title: "Publicación segura",
    text: "Va en plataformas reconocidas, con HTTPS y monitoreo para saber si está disponible.",
  },
  {
    title: "Código revisado",
    text: "Cada entrega pasa por una revisión y las credenciales se manejan de forma segura.",
  },
  {
    title: "Datos cuidados",
    text: "Los formularios respetan la Ley 25.326 de Protección de Datos Personales.",
  },
  {
    title: "Ajustes después de publicar",
    text: "Medimos resultados y seguimos optimizando cuando la página ya está en uso.",
  },
];

const questions = [
  {
    question: "¿Puedo empezar con una landing y sumar una tienda después?",
    answer: "Sí. Podés empezar por una sola página y agregar secciones, catálogo o cobro cuando haga falta.",
  },
  {
    question: "Ya tengo un sitio. ¿Lo pueden mejorar?",
    answer: "Sí. Sumamos diseño, funciones o SEO a lo que ya tenés, sin romper lo que funciona.",
  },
  {
    question: "¿Trabajan con negocios de otras ciudades o países?",
    answer: "Sí. Estamos en Resistencia, Chaco, y trabajamos a distancia con todo el mundo.",
  },
  {
    question: "¿Con qué tecnología las hacen?",
    answer:
      "La elegimos según el proyecto, priorizando rendimiento y que pueda crecer. Trabajamos con React, Astro, Node.js y PostgreSQL, entre otras.",
  },
  {
    question: "¿Me ayudan a definir los precios de lo que vendo?",
    answer: "Sí. En el equipo hay una contadora: también trabajamos precios, presupuestos y rentabilidad.",
  },
];

export default function DesarrolloWebPage() {
  return (
    <ServiceShell service={service}>
      <WebBuilder
        example={
          <ServiceExample
            service={service}
            title="Esta ya está publicada."
            text="El sitio institucional del Dr. Masedo Carlos Dante, cirujano plástico. Reúne formación, servicios, galería y testimonios, con el pedido de consulta en la primera pantalla."
            visual={<MedicalSiteVisual />}
          >
            <Button asChild variant="clara" className="mt-7">
              <a href="https://drmasedo.com/" target="_blank" rel="noopener noreferrer">
                Visitar el sitio
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-9 max-w-[32rem] border-t-2 border-white/25 pt-5 text-pretty">
              <span className="font-[640]">En desarrollo ahora:</span> el sitio de Chaco Implantes y la tienda online de
              Neutron Tecnología.
            </p>
          </ServiceExample>
        }
        details={<ServiceDetails title="Lo que viene con cualquiera." included={included} questions={questions} />}
      />
    </ServiceShell>
  );
}
