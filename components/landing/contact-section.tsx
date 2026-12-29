"use client";

import { useState } from "react";
import { Check, Mail, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NEEDS, createBriefMessage } from "@/lib/brief";
import { trackMetaPixelContactLeadClick } from "@/lib/meta-pixel";
import { CONTACT_EMAIL } from "@/lib/site";
import { useBrief } from "./brief-context";
import { WhatsAppIcon } from "./whatsapp";
import { WhatsAppLink } from "./whatsapp-link";

const businesses = ["un comercio", "un consultorio", "un estudio", "una empresa", "un emprendimiento", "una idea"];
const timings = ["cuanto antes", "este mes", "en los próximos meses", "cuando tenga un presupuesto"];

export function ContactSection() {
  const { chosenNeeds, toggle } = useBrief();
  const [name, setName] = useState("");
  const [business, setBusiness] = useState(businesses[0]);
  const [timing, setTiming] = useState(timings[0]);
  const message = createBriefMessage({ name, business, needs: chosenNeeds, timing });

  return (
    <section id="contacto" className="nivela-seccion bg-cielo pb-20 pt-[calc(clamp(40px,9vw,130px)+2rem)] lg:pb-28">
      <div className="contenedor">
        <div className="max-w-[56rem]">
          <h2 className="titular titulo-seccion">Tu mensaje ya está casi escrito.</h2>
          <p className="bajada mt-5 max-w-[36rem] text-tinta/85">
            Completá lo que falta y mandalo por WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end lg:gap-14">
          <div className="relative rounded-[1.75rem] rounded-bl-none bg-white p-6 sm:p-10 lg:p-12">
            <svg viewBox="0 0 28 28" className="absolute -bottom-[27px] left-0 h-7 w-7" aria-hidden="true">
              <path d="M0 0h28C22 4 8 10 0 28Z" fill="#fff" />
            </svg>

            <div className="text-[1.5rem] font-[460] leading-[1.55] tracking-[-0.025em] sm:text-[1.875rem] lg:text-[2.25rem]">
              <p>
                Hola, soy{" "}
                <input
                  type="text"
                  value={name}
                  maxLength={40}
                  size={Math.max(name.length, 9)}
                  autoComplete="given-name"
                  aria-label="Tu nombre"
                  placeholder="tu nombre"
                  onChange={(event) => setName(event.target.value)}
                  className="campo-frase min-w-[4ch] [field-sizing:content]"
                />
                . Tengo{" "}
                <select
                  value={business}
                  aria-label="Qué tenés"
                  onChange={(event) => setBusiness(event.target.value)}
                  className="campo-frase"
                >
                  {businesses.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>{" "}
                y necesito:
              </p>

              <div role="group" aria-label="Qué necesitás" className="my-5 flex flex-wrap gap-2 sm:gap-2.5">
                {NEEDS.map((need) => {
                  const isOn = chosenNeeds.includes(need.id);
                  const Icon = isOn ? Check : Plus;
                  return (
                    <button
                      key={need.id}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() => toggle(need.id, "contacto")}
                      className={`pesa pesa-boton inline-flex h-11 items-center gap-1.5 px-3 pb-1 text-[15px] sm:h-12 sm:gap-2 sm:px-4 sm:text-lg ${
                        isOn
                          ? need.side === "negocio"
                            ? "pesa-negocio"
                            : ""
                          : "pesa-clara"
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
                      <span className="sm:hidden">{need.label}</span>
                      <span className="max-sm:hidden">{need.phrase}</span>
                    </button>
                  );
                })}
              </div>

              <p>
                Me gustaría empezar{" "}
                <select
                  value={timing}
                  aria-label="Cuándo te gustaría empezar"
                  onChange={(event) => setTiming(event.target.value)}
                  className="campo-frase"
                >
                  {timings.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                .
              </p>
            </div>
          </div>

          <div className="pt-4 lg:pb-2 lg:pt-0">
            <Button asChild size="lg" className="w-full">
              <WhatsAppLink message={message} label="Enviar mensaje armado" location="cta_section">
                <WhatsAppIcon className="h-6 w-6" />
                Enviar por WhatsApp
              </WhatsAppLink>
            </Button>
            <p className="mt-5 text-[15px] leading-snug text-tinta/85">
              Se abre WhatsApp con el texto listo. Lo podés cambiar antes de enviarlo.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?body=${encodeURIComponent(message)}`}
              onClick={() =>
                trackMetaPixelContactLeadClick({ label: "Gmail", location: "cta_section", method: "email" })
              }
              className="mt-5 inline-flex items-center gap-2 py-2 font-[640] underline decoration-2 underline-offset-[6px] hover:decoration-azul"
            >
              <Mail className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              Prefiero escribir un mail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
