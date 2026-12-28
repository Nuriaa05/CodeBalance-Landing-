"use client";

import { siGmail, siInstagram, siWhatsapp } from "simple-icons";
import { trackMetaPixelContactLeadClick } from "@/lib/meta-pixel";
import { CONTACT_EMAIL } from "./contact-section";
import { NAV_LINKS } from "./nav-links";
import { WHATSAPP_URL } from "./whatsapp";
import { Wordmark } from "./wordmark";

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/codebalance_/", icon: siInstagram, contactMethod: null },
  { name: "WhatsApp", href: WHATSAPP_URL, icon: siWhatsapp, contactMethod: "whatsapp" },
  { name: "Gmail", href: `mailto:${CONTACT_EMAIL}`, icon: siGmail, contactMethod: "email" },
] as const;

export function FooterSection() {
  return (
    <footer className="overflow-hidden bg-tinta pt-16 text-white lg:pt-24">
      <div className="contenedor">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.6fr)_1fr_1fr]">
          <p className="max-w-[30rem] text-lg leading-relaxed text-white/80 text-pretty">
            Ayudamos a emprendedores, profesionales y empresas a fortalecer su presencia digital y ordenar sus
            procesos con tecnología, marketing y finanzas.
          </p>
          <nav aria-label="Secciones">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-1">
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

        <p className="mt-16 text-[15px] text-white/70 lg:mt-24">2026 CodeBalance. Todos los derechos reservados.</p>
        <a
          href="#inicio"
          aria-label="CodeBalance, volver al inicio"
          className="-mb-[0.13em] mt-4 block text-[clamp(2.6rem,14vw,12.2rem)] leading-[0.95]"
        >
          <Wordmark onDark className="tracking-[-0.055em]" />
        </a>
      </div>
    </footer>
  );
}
