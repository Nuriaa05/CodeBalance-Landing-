import type { Service } from "@/lib/services";
import { SERVICE_TONES } from "./tone";

type ServiceOptionsProps = {
  service: Service;
  title: string;
  /** Opción que surge de lo que se armó arriba. */
  recommendedId?: string;
};

export function ServiceOptions({ service, title, recommendedId }: ServiceOptionsProps) {
  const tone = SERVICE_TONES[service.side];

  return (
    <section id="opciones" className="bg-white py-20 lg:py-32">
      <div className="contenedor">
        <h2 className="titular titulo-seccion sube max-w-[56rem]">{title}</h2>

        <ul className="mt-10 lg:mt-16">
          {service.options.map((option) => {
            const isRecommended = option.id === recommendedId;
            return (
              <li key={option.id} className="border-t-2 border-tinta/12 py-2 last:border-b-2">
                <div
                  className={`grid gap-x-14 gap-y-3 rounded-2xl px-4 py-6 transition-colors duration-500 max-sm:-mx-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-6 lg:py-8 ${
                    isRecommended ? tone.background : ""
                  }`}
                >
                  <div className="flex min-h-10 flex-wrap items-center gap-x-4 gap-y-2 self-start">
                    <h3 className="text-[1.625rem] font-[720] leading-tight tracking-[-0.03em] [font-stretch:106%] lg:text-[2rem]">
                      {option.name}
                    </h3>
                    {isRecommended && (
                      <span className={`pesa cae inline-flex h-9 items-center px-3 pb-1 text-[15px] ${tone.pesa}`}>
                        Te conviene
                      </span>
                    )}
                  </div>
                  <div className="max-w-[38rem] space-y-3 text-[1.0625rem] leading-relaxed text-pretty lg:text-lg">
                    <p>{option.description}</p>
                    <p>
                      <span className="font-[640]">Va para vos si:</span> {option.fit.charAt(0).toLowerCase()}
                      {option.fit.slice(1)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
