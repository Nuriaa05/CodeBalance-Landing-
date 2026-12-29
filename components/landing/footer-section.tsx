"use client";

import Link from "next/link";
import { siGmail, siInstagram, siWhatsapp } from "simple-icons";
import { trackMetaPixelContactLeadClick } from "@/lib/meta-pixel";
import { SERVICE_LIST } from "@/lib/services";
import { CONTACT_EMAIL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";
import { NAV_LINKS } from "./nav-links";
import { Wordmark } from "./wordmark";

const socialLinks = [
  { name: "Instagram", href: INSTAGRAM_URL, icon: siInstagram, contactMethod: null },
  { name: "WhatsApp", href: WHATSAPP_URL, icon: siWhatsapp, contactMethod: "whatsapp" },
  { name: "Gmail", href: `mailto:${CONTACT_EMAIL}`, icon: siGmail, contactMethod: "email" },
] as const;

const listTitle = "mb-3 text-[15px] text-white/70";

export function FooterSection({ sectionBase = "" }: { sectionBase?: "" | "/" }) {
  return (
    <footer className="overflow-hidden bg-tinta pt-16 text-white lg:pt-24">
      <div className="contenedor">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-12 lg:grid-cols-[minmax(0,1.7fr)_1.25fr_1fr_auto]">
          <div className="col-span-2 max-w-[30rem] space-y-4 text-lg leading-relaxed text-white/80 text-pretty md:col-span-3 lg:col-span-1">
            <p>
              Ayudamos a emprendedores, profesionales y empresas a fortalecer su presencia digital y ordenar sus
              procesos con tecnología, marketing y finanzas.
            </p>
            <p>Estamos en Resistencia, Chaco, y trabajamos a distancia con todo el mundo.</p>
          </div>
          <nav aria-labelledby="pie-servicios">
            <h2 id="pie-servicios" className={listTitle}>
              Servicios
            </h2>
            <ul className="space-y-1">
              {SERVICE_LIST.map((service) => (
                <li key={service.id}>
                  <Link href={service.path} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="pie-agencia">
            <h2 id="pie-agencia" className={listTitle}>
              La agencia
            </h2>
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={`${sectionBase}${link.href}`} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-md:col-span-2">
            <h2 className={listTitle}>Contacto</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 md:flex-col">
              {socialLinks.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      onClick={() => {
                        if (!link.contactMethod) return;
                        trackMetaPixelContactLeadClick({
                          label: link.name,
                          location: "footer_social",
                          method: link.contactMethod,
                        });
                      }}
                      className="inline-flex items-center gap-3 py-1.5 underline-offset-4 hover:underline"
                    >
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
                        <path d={link.icon.path} fill="currentColor" />
                      </svg>
                      {link.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="mt-16 text-[15px] text-white/70 lg:mt-24">© CodeBalance. Todos los derechos reservados.</p>
        <a
          href={`${sectionBase}#inicio`}
          aria-label="CodeBalance, volver al inicio"
          className="-mb-[0.13em] mt-4 block text-[clamp(2.6rem,14vw,12.2rem)] leading-[0.95]"
        >
          <Wordmark tone="clara" className="tracking-[-0.055em]" />
        </a>
      </div>
    </footer>
  );
}
