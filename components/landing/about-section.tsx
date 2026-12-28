import Image from "next/image";

export function AboutSection() {
  return (
    <section id="nosotros" className="overflow-hidden bg-pomelo py-20 text-tinta lg:py-32">
      <div className="contenedor grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
        <div>
          <h2 className="titular titulo-seccion">Dos desarrolladores y una contadora.</h2>
          <div className="mt-7 max-w-[38rem] space-y-4 text-[1.0625rem] leading-relaxed text-pretty lg:mt-9 lg:text-lg">
            <p>
              Creemos que un negocio crece cuando la estrategia, la tecnología y las finanzas trabajan en
              conjunto. Por eso la agencia la fundamos entre perfiles distintos: dos desarrolladores
              especializados en soluciones digitales y una contadora enfocada en estrategia financiera,
              crecimiento y marketing.
            </p>
            <p>
              No nos limitamos a entregarte una página, una campaña o un sistema. Miramos cada proyecto
              completo para optimizar procesos, aumentar tu rentabilidad y potenciar tu presencia digital.
            </p>
          </div>
          <p className="mt-8 max-w-[34rem] text-2xl font-[720] leading-[1.12] tracking-[-0.03em] text-balance [font-stretch:106%] lg:text-[2rem]">
            Un solo equipo que entiende la parte técnica y la financiera de cada decisión.
          </p>
        </div>

        {/* La foto entra torcida y se nivela al bajar. */}
        <div className="nivela [--desde:6deg]">
          <Image
            src="/about-team.webp"
            alt="Los tres integrantes de CodeBalance trabajando en una mesa con sus computadoras"
            width={720}
            height={900}
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[50%_80%]"
          />
        </div>
      </div>
    </section>
  );
}
