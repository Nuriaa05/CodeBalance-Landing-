import { ArrowUpRight } from "lucide-react";
import { PhoneCasesVisual } from "@/components/landing/case-visuals";
import { MarketingBuilder } from "@/components/services/marketing-builder";
import { ServiceDetails } from "@/components/services/service-details";
import { ServiceExample } from "@/components/services/service-example";
import { ServiceShell, createServiceMetadata } from "@/components/services/service-shell";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/services";

const service = SERVICES.marketing;

export const metadata = createServiceMetadata(service);

const included = [
  {
    title: "Un objetivo que se cuenta",
    text: "Antes de publicar definimos qué tiene que lograr la campaña y con qué número lo medimos.",
  },
  {
    title: "Más de una versión",
    text: "Probamos anuncios distintos y ponemos el presupuesto en el que trae más consultas.",
  },
  {
    title: "Medición y ajustes",
    text: "Miramos los resultados y corregimos mientras la campaña está en marcha.",
  },
  {
    title: "Ofertas que cierran",
    text: "En el equipo hay una contadora: revisamos que una promoción no te haga perder plata.",
  },
];

const questions = [
  {
    question: "¿Necesito una página web para hacer publicidad?",
    answer:
      "No siempre. Un anuncio puede llevar a tu WhatsApp o a tu Instagram. Si conviene una landing, también la hacemos.",
  },
  {
    question: "¿Cuánto hay que invertir en anuncios?",
    answer: "Depende de lo que vendés y de a quién le hablás. Lo definimos en el diagnóstico, antes de empezar.",
  },
  {
    question: "¿Me conviene publicidad o SEO?",
    answer:
      "Se complementan. La publicidad aparece mientras la pagás; el SEO trabaja los resultados que no se pagan por visita. En el diagnóstico vemos por cuál empezar.",
  },
  {
    question: "¿Qué pasa cuando la campaña ya está andando?",
    answer: "Seguimos. Medimos resultados, ajustamos y optimizamos.",
  },
  {
    question: "¿Trabajan con negocios de otras ciudades o países?",
    answer: "Sí. Estamos en Resistencia, Chaco, y trabajamos a distancia con todo el mundo.",
  },
];

export default function MarketingDigitalPage() {
  return (
    <ServiceShell service={service}>
      <MarketingBuilder
        example={
          <ServiceExample
            service={service}
            title="Mirá este trabajo."
            text="Hicimos el marketing de Neutron Tecnología, que vende accesorios para celulares, para darle mayor presencia digital. Tocá las fundas."
            visual={<PhoneCasesVisual />}
          >
            <Button asChild variant="clara" className="mt-7">
              <a href="https://www.instagram.com/nraccesoriosok/" target="_blank" rel="noopener noreferrer">
                Ver el Instagram
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-9 max-w-[32rem] border-t-2 border-white/25 pt-5 text-pretty">
              <span className="font-[640]">En desarrollo ahora:</span> su tienda online.
            </p>
          </ServiceExample>
        }
        details={<ServiceDetails title="Lo que viene con la campaña." included={included} questions={questions} />}
      />
    </ServiceShell>
  );
}
