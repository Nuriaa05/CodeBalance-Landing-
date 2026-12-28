import type { ReactNode } from "react";
import type { Service } from "@/lib/services";
import { SERVICE_TONES } from "./tone";

type ServiceExampleProps = {
  service: Service;
  title: string;
  text: string;
  /** Botón o aclaración debajo del texto. */
  children?: ReactNode;
  visual: ReactNode;
};

export function ServiceExample({ service, title, text, children, visual }: ServiceExampleProps) {
  return (
    <section
      id="ejemplo"
      className={`nivela-seccion pb-20 pt-[calc(clamp(40px,9vw,130px)+2rem)] lg:pb-28 ${SERVICE_TONES[service.side].example}`}
    >
      <div className="contenedor grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <div>
          <h2 className="titular titulo-seccion">{title}</h2>
          <p className="bajada mt-6 max-w-[32rem]">{text}</p>
          {children}
        </div>
        <div className="group nivela [--desde:-5deg]">{visual}</div>
      </div>
    </section>
  );
}
