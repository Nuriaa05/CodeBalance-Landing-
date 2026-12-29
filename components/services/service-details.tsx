import { Plus } from "lucide-react";

type ServiceDetailsProps = {
  title: string;
  included: readonly { title: string; text: string }[];
  questions: readonly { question: string; answer: string }[];
};

/** Lo que incluye el servicio, al lado de las dudas que aparecen antes de contratarlo. */
export function ServiceDetails({ title, included, questions }: ServiceDetailsProps) {
  return (
    // Después de las opciones, que también van en blanco, alcanza con un solo margen.
    <section className="bg-white py-20 lg:py-28 [#opciones+&]:pt-0">
      <div className="contenedor grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
        <div className="rounded-[1.75rem] bg-tinta p-6 pb-3 text-white sm:p-9 sm:pb-5">
          <h2 className="titular text-[clamp(1.625rem,1.2rem+1.6vw,2.375rem)]">{title}</h2>
          <dl className="mt-6">
            {included.map((item) => (
              <div key={item.title} className="border-t-2 border-white/15 py-4">
                <dt className="text-lg font-[640] tracking-[-0.02em]">{item.title}</dt>
                <dd className="mt-1 leading-relaxed text-white/80 text-pretty">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:pt-9">
          <h2 className="titular titulo-interior">Antes de arrancar.</h2>
          <div className="mt-6 lg:mt-8">
            {questions.map((item, index) => (
              <details
                key={item.question}
                name="preguntas-servicio"
                open={index === 0}
                className="pregunta group border-t-2 border-tinta/12"
              >
                <summary className="flex items-center gap-5 py-4 text-lg font-[640] leading-tight tracking-[-0.02em] lg:py-5 lg:text-xl">
                  <span className="flex-1 text-balance">{item.question}</span>
                  <Plus
                    className="h-6 w-6 shrink-0 text-azul transition-transform duration-500 ease-salto group-open:rotate-[135deg]"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[40rem] pb-6 text-[1.0625rem] leading-relaxed text-grafito text-pretty">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
