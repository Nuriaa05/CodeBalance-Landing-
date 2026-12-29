import { PageAudit } from "@/components/services/page-audit";
import { SeoBuilder } from "@/components/services/seo-builder";
import { ServiceDetails } from "@/components/services/service-details";
import { ServiceExample } from "@/components/services/service-example";
import { ServiceShell, createServiceMetadata } from "@/components/services/service-shell";
import { SERVICES } from "@/lib/services";

const service = SERVICES.presencia;

export const metadata = createServiceMetadata(service);

const included = [
  {
    title: "Revisión técnica",
    text: "Vemos cómo lee tu sitio un buscador: títulos, direcciones, datos y velocidad.",
  },
  {
    title: "Textos que se buscan",
    text: "Títulos y contenido con las palabras que usan tus clientes, no las del rubro.",
  },
  {
    title: "Diseño que no rompe",
    text: "Sumamos mejoras a tu sitio o sistema cuidando lo que ya funciona.",
  },
  {
    title: "Medición y ajustes",
    text: "Medimos resultados y seguimos optimizando después de publicar los cambios.",
  },
];

const questions = [
  {
    question: "¿Me garantizan el primer puesto?",
    answer:
      "No. El orden lo decide Google y nadie lo puede asegurar. Lo que hacemos es darle un sitio claro, rápido y con buena información para que te elija más seguido.",
  },
  {
    question: "¿Cuánto tarda en notarse?",
    answer:
      "Depende de tu rubro y de cómo esté tu sitio. Un cambio puede verse en horas o tardar varios meses, por eso lo medimos en el tiempo.",
  },
  {
    question: "¿Google va a mostrar el resultado tal cual lo armé?",
    answer:
      "No siempre. Google puede cambiar el título, la descripción o la foto según la búsqueda. Nosotros le dejamos la mejor versión para elegir.",
  },
  {
    question: "¿Tengo que hacer el sitio de nuevo?",
    answer: "No siempre. Trabajamos sobre lo que ya tenés, y si conviene rehacer una parte te lo decimos antes.",
  },
  {
    question: "¿Trabajan con negocios de otras ciudades o países?",
    answer: "Sí. Estamos en Resistencia, Chaco, y trabajamos a distancia con todo el mundo.",
  },
];

export default function PosicionamientoSeoPage() {
  return (
    <ServiceShell service={service}>
      <SeoBuilder
        example={
          <ServiceExample
            service={service}
            title="Probalo con esta misma página."
            text="Esto es parte de lo que lee un buscador antes de mostrarte. Tocá el botón y lo revisamos en vivo, sobre la página que estás mirando."
            visual={<PageAudit />}
          />
        }
        details={<ServiceDetails title="Qué trabajamos en tu sitio." included={included} questions={questions} />}
      />
    </ServiceShell>
  );
}
