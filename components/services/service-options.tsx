import type { Service } from "@/lib/services";
import { SERVICE_TONES } from "./tone";

type ServiceOptionsProps = {
  service: Service;
  title: string;
  /** Opción que surge de lo que se armó arriba. */
  recommendedId?: string;
};

const columns: Record<number, string> = {
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
};

/** Las opciones se apoyan en el piso como pesas, y la recomendada sobresale. */
export function ServiceOptions({ service, title, recommendedId }: ServiceOptionsProps) {
  const tone = SERVICE_TONES[service.id];

  return (
    <section id="opciones" className="bg-white py-20 lg:py-28">
      <div className="contenedor">
        <h2 className="titular titulo-interior sube max-w-[44rem]">{title}</h2>

        <ul
          className={`mt-8 grid gap-3 lg:mt-12 xl:gap-4 xl:border-b-[3px] xl:border-tinta ${columns[service.options.length]}`}
        >
          {service.options.map((option) => {
            const isRecommended = option.id === recommendedId;
            return (
              <li key={option.id} className="xl:row-span-3 xl:grid xl:grid-rows-subgrid">
                <div
                  className={`grid gap-x-12 gap-y-4 rounded-2xl p-6 text-[1.0625rem] leading-relaxed transition-colors duration-500 md:max-xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:max-xl:p-8 xl:row-span-3 xl:grid-rows-subgrid xl:rounded-b-none xl:p-7 ${
                    isRecommended ? tone.option : tone.optionRest
                  } ${
                    // Las demás dejan arriba el lugar de la etiqueta (3 rem).
                    recommendedId && !isRecommended ? "xl:mt-12" : ""
                  }`}
                >
                  <div className="md:max-xl:row-span-2">
                    {isRecommended && (
                      <p className="mb-3 flex h-9">
                        <span className="pesa pesa-clara cae inline-flex items-center px-3 pb-1 text-[15px]">
                          Te conviene
                        </span>
                      </p>
                    )}
                    <h3 className="text-[1.625rem] font-[720] leading-[1.1] tracking-[-0.03em] text-balance [font-stretch:106%]">
                      {option.name}
                    </h3>
                  </div>
                  <p className="max-w-[36rem] text-pretty">{option.description}</p>
                  <p className="border-t-2 border-current/15 pt-4 text-pretty">
                    <span className="font-[640]">Va para vos si:</span> {option.fit.charAt(0).toLowerCase()}
                    {option.fit.slice(1)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
