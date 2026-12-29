import { PriceDemo } from "@/components/landing/service-demos";
import { FinanceBuilder } from "@/components/services/finance-builder";
import { ServiceDetails } from "@/components/services/service-details";
import { ServiceExample } from "@/components/services/service-example";
import { ServiceShell, createServiceMetadata } from "@/components/services/service-shell";
import { SERVICES } from "@/lib/services";

const service = SERVICES.finanzas;

export const metadata = createServiceMetadata(service);

const included = [
  {
    title: "Una contadora en el equipo",
    text: "Enfocada en estrategia financiera, crecimiento y marketing.",
  },
  {
    title: "Precios con sustento",
    text: "Cuánto cuesta lo que vendés, a cuánto conviene venderlo y qué te deja plata.",
  },
  {
    title: "Un plan con números",
    text: "Presupuestos y proyecciones para decidir antes de gastar.",
  },
  {
    title: "Información reservada",
    text: "No la compartimos con terceros. Si hace falta, firmamos un acuerdo de confidencialidad.",
  },
];

const questions = [
  {
    question: "¿Se ocupan de los impuestos?",
    answer: "Sí, para monotributistas y responsables inscriptos (persona física).",
  },
  {
    question: "No tengo los números ordenados. ¿Puedo empezar igual?",
    answer: "Sí. En el diagnóstico vemos qué hay y definimos qué te conviene hacer primero.",
  },
  {
    question: "¿La cuenta de arriba es exacta?",
    answer:
      "Es una guía: toma un solo producto y no incluye impuestos. El análisis completo mira todo lo que vendés y todo lo que gastás.",
  },
  {
    question: "¿Se puede conectar con mi sistema o mi tienda?",
    answer:
      "Sí. En el equipo también hay dos desarrolladores, así que las ventas y los gastos pueden registrarse en un sistema en vez de una planilla.",
  },
  {
    question: "¿Trabajan con negocios de otras ciudades o países?",
    answer:
      "Sí. Estamos en Resistencia, Chaco, y trabajamos a distancia con todo el mundo. La parte impositiva es para Argentina.",
  },
];

export default function EstrategiaFinancieraPage() {
  return (
    <ServiceShell service={service}>
      <FinanceBuilder
        example={
          <ServiceExample
            service={service}
            title="Sumarle un porcentaje no alcanza."
            text="Si a lo que te cuesta $ 10.000 le sumás 30 %, no ganás 30 %: ganás 23 %. Mové los números y mirá a cuánto tendrías que venderlo."
            visual={
              <div className="flex lg:justify-end">
                <PriceDemo />
              </div>
            }
          />
        }
        details={<ServiceDetails title="Cómo miramos tus números." included={included} questions={questions} />}
      />
    </ServiceShell>
  );
}
