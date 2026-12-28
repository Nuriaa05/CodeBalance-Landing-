import { Plus } from "lucide-react";
import { TechMarquee } from "./tech-marquee";

const questions = [
  {
    question: "¿Tengo que contratar todo junto?",
    answer:
      "No. Podés empezar por una sola cosa: una landing, un sistema, una campaña o el orden de tus finanzas. Lo demás se suma cuando haga falta.",
  },
  {
    question: "¿Trabajan con negocios que recién arrancan?",
    answer:
      "Sí. Trabajamos con emprendedores, profesionales y empresas. En el diagnóstico definimos qué te conviene hacer primero según el momento de tu negocio.",
  },
  {
    question: "¿Qué pasa después de publicar?",
    answer:
      "Seguimos. Medimos resultados, ajustamos y optimizamos para que el proyecto siga dando resultado después del lanzamiento.",
  },
  {
    question: "¿Quién ve la información de mi negocio?",
    answer:
      "No la compartimos con terceros, ni la tuya ni la de tus clientes. Cuando el proyecto lo requiere, firmamos un acuerdo de confidencialidad (NDA).",
  },
  {
    question: "¿Dónde queda alojado y qué tan seguro es?",
    answer:
      "Desplegamos en plataformas reconocidas, con HTTPS por defecto y monitoreo de disponibilidad. Las credenciales se manejan de forma segura y el código se revisa en cada entrega.",
  },
  {
    question: "¿Cumplen con la ley de datos personales?",
    answer:
      "Sí. Diseñamos formularios y bases de datos respetando la Ley 25.326 de Protección de Datos Personales.",
  },
  {
    question: "¿También ven la parte impositiva?",
    answer:
      "Sí, para monotributistas y responsables inscriptos (persona física), además de precios, presupuestos y rentabilidad.",
  },
];

export function QuestionsSection() {
  return (
    <section id="preguntas" className="overflow-x-clip bg-white pt-20 lg:pt-32">
      <div className="contenedor grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <h2 className="titular titulo-seccion sube lg:sticky lg:top-32 lg:self-start">
          Lo que conviene preguntar antes.
        </h2>
        <div>
          {questions.map((item, index) => (
            <details
              key={item.question}
              name="preguntas"
              open={index === 0}
              className="pregunta group border-t-2 border-tinta/12"
            >
              <summary className="flex items-center gap-5 py-5 text-xl font-[640] leading-tight tracking-[-0.02em] lg:text-2xl">
                <span className="flex-1 text-balance">{item.question}</span>
                <Plus
                  className="h-6 w-6 shrink-0 text-azul transition-transform duration-500 ease-salto group-open:rotate-[135deg]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[40rem] pb-7 text-[1.0625rem] leading-relaxed text-grafito text-pretty">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
      <TechMarquee />
    </section>
  );
}
