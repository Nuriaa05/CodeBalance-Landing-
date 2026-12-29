import Image from "next/image";

export function AboutSection() {
  return (
    // overflow-x-clip y no hidden: hidden frena las animaciones atadas al scroll.
    <section id="nosotros" className="overflow-x-clip bg-pomelo py-20 text-tinta lg:py-32">
      <div className="contenedor grid gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-9">
        <h2 className="titular titulo-seccion">Lo técnico y lo financiero, en la misma mesa.</h2>

        {/* La foto entra torcida y se nivela al bajar. */}
        <div className="nivela [--desde:6deg] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <Image
            src="/about-team.webp"
            alt="Los tres integrantes de CodeBalance trabajando en una mesa con sus computadoras"
            width={720}
            height={900}
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="aspect-[5/4] w-full rounded-[1.75rem] object-cover object-[50%_82%] lg:aspect-square"
          />
        </div>

        <div className="max-w-[38rem] space-y-4 text-[1.0625rem] leading-relaxed text-pretty lg:text-lg">
          <p>
            Creemos que un negocio crece cuando la estrategia, la tecnología y las finanzas trabajan en
            conjunto. Por eso fundamos la agencia entre perfiles distintos: dos desarrolladores
            especializados en soluciones digitales y una contadora enfocada en estrategia financiera,
            crecimiento y marketing.
          </p>
          <p>
            No nos limitamos a entregarte una página, una campaña o un sistema. Miramos cada proyecto
            completo para optimizar procesos, aumentar tu rentabilidad y potenciar tu presencia digital.
          </p>
        </div>
      </div>
    </section>
  );
}
