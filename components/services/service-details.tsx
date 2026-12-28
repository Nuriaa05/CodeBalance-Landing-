import { Plus } from "lucide-react";

type ServiceDetailsProps = {
  title: string;
  included: readonly { title: string; text: string }[];
  questions: readonly { question: string; answer: string }[];
};

export function ServiceDetails({ title, included, questions }: ServiceDetailsProps) {
  return (
    <section className="overflow-x-clip bg-white py-20 lg:py-32">
      <div className="contenedor space-y-20 lg:space-y-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <h2 className="titular titulo-seccion sube">{title}</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:pt-3">
            {included.map((item) => (
              <div key={item.title}>
                <dt className="text-xl font-[640] tracking-[-0.02em]">{item.title}</dt>
                <dd className="mt-2 text-[1.0625rem] leading-relaxed text-grafito text-pretty">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <h2 className="titular titulo-seccion sube lg:sticky lg:top-32 lg:self-start">Antes de arrancar.</h2>
          <div>
            {questions.map((item, index) => (
              <details
                key={item.question}
                name="preguntas-servicio"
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
      </div>
    </section>
  );
}
