import { WhatsAppIcon } from "@/components/landing/whatsapp";
import { WhatsAppLink } from "@/components/landing/whatsapp-link";
import { Button } from "@/components/ui/button";
import type { Service } from "@/lib/services";
import { SERVICE_TONES } from "./tone";

type ServiceContactProps = { service: Service; title: string; message: string; note?: string };

export function ServiceContact({
  service,
  title,
  message,
  note = "Es lo que marcaste arriba. Lo podés cambiar antes de enviarlo.",
}: ServiceContactProps) {
  const tone = SERVICE_TONES[service.id];

  return (
    <section
      id="contacto"
      className={`nivela-seccion pb-20 pt-[calc(clamp(40px,9vw,130px)+2rem)] lg:pb-28 ${tone.contact}`}
    >
      <div className="contenedor">
        <h2 className="titular titulo-interior">{title}</h2>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end lg:gap-14">
          <div className="relative rounded-[1.75rem] rounded-bl-none bg-white p-6 sm:p-10">
            <svg viewBox="0 0 28 28" className="absolute -bottom-[27px] left-0 h-7 w-7" aria-hidden="true">
              <path d="M0 0h28C22 4 8 10 0 28Z" fill="#fff" />
            </svg>
            <p className="break-words text-[1.375rem] font-[460] leading-[1.35] tracking-[-0.025em] text-pretty sm:text-[1.875rem]">
              {message}
            </p>
          </div>
          <div className="pt-4 lg:pt-0">
            <Button asChild size="lg" variant={tone.contactAction} className="w-full">
              <WhatsAppLink
                message={message}
                label={`Enviar consulta de ${service.name}`}
                location={`${service.id}_page_contact`}
                service={service.name}
              >
                <WhatsAppIcon className="h-6 w-6" />
                Enviar por WhatsApp
              </WhatsAppLink>
            </Button>
            <p className="mt-5 text-[15px] leading-snug text-tinta/85">{note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
