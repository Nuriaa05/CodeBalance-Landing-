import { ServiceDetails } from "@/components/services/service-details";
import { ServiceShell, createServiceMetadata } from "@/components/services/service-shell";
import { SystemsBuilder } from "@/components/services/systems-builder";
import { SystemsExample } from "@/components/services/systems-example";
import { SERVICES } from "@/lib/services";

const service = SERVICES.sistemas;

export const metadata = createServiceMetadata(service);

const included = [
  {
    title: "Pensado para tu operación",
    text: "Primero vemos cómo trabajás hoy y después definimos qué tiene que hacer el sistema.",
  },
  {
    title: "Código revisado",
    text: "Usamos control de versiones y cada entrega pasa por una revisión.",
  },
  {
    title: "Datos cuidados",
    text: "Las bases de datos respetan la Ley 25.326 de Protección de Datos Personales.",
  },
  {
    title: "Ajustes después de publicar",
    text: "Seguimos optimizando cuando el sistema ya está en uso.",
  },
];

const questions = [
  {
    question: "¿Tengo que dejar las herramientas que ya uso?",
    answer:
      "No siempre. Si algo te funciona, podemos conectarlo y automatizar los pasos que hoy hacés a mano.",
  },
  {
    question: "¿Puedo empezar por una sola parte?",
    answer: "Sí. Conviene arrancar por lo que más tiempo te lleva y sumar el resto cuando haga falta.",
  },
  {
    question: "¿Quién ve la información de mi negocio?",
    answer:
      "No la compartimos con terceros, ni la tuya ni la de tus clientes. Cuando el proyecto lo requiere, firmamos un acuerdo de confidencialidad (NDA).",
  },
  {
    question: "¿Con qué tecnología los hacen?",
    answer:
      "La elegimos según el proyecto, priorizando rendimiento y que pueda crecer. Trabajamos con React, Node.js y PostgreSQL, entre otras.",
  },
  {
    question: "¿Trabajan con negocios de otras ciudades o países?",
    answer: "Sí. Estamos en Resistencia, Chaco, y trabajamos a distancia con todo el mundo.",
  },
];

export default function SistemasPage() {
  return (
    <ServiceShell service={service}>
      <SystemsBuilder
        example={<SystemsExample />}
        details={<ServiceDetails title="Lo que viene con el sistema." included={included} questions={questions} />}
      />
    </ServiceShell>
  );
}
