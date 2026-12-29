"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "./nav-links";
import { WHATSAPP_CONTACT_MESSAGE, WhatsAppIcon } from "./whatsapp";
import { WhatsAppLink } from "./whatsapp-link";
import { Wordmark, type WordmarkTone } from "./wordmark";

/** Botones del menú que se distinguen sobre cada portada. */
const buttonTones = { color: "codigo", tinta: "tinta", clara: "clara" } as const satisfies Record<WordmarkTone, string>;

type NavigationProps = {
  /** Vacío en el inicio. En las demás páginas, "/" para volver a sus secciones. */
  sectionBase?: "" | "/";
  /** Color sobre la portada. Al bajar, el menú pasa a blanco y usa los del logo. */
  tone?: WordmarkTone;
};

export function Navigation({ sectionBase = "", tone = "color" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["inicio", ...NAV_LINKS.map((link) => link.href.slice(1)), "contacto"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -64% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => setIsMenuOpen(false);

    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  const currentTone = isScrolled || isMenuOpen ? "color" : tone;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-10 transition-[background-color,box-shadow,color] duration-300 ${
          currentTone === "clara" ? "text-white [--ring:#fff]" : ""
        } ${
          isScrolled && !isMenuOpen ? "bg-white/92 shadow-[0_1px_0_rgb(11_19_51/0.1)] backdrop-blur-md" : ""
        }`}
      >
        <div className="contenedor flex h-[4.5rem] items-center justify-between gap-6">
          <a href={`${sectionBase}#inicio`} onClick={() => setIsMenuOpen(false)} aria-label="CodeBalance, inicio" className="text-2xl">
            <Wordmark tone={currentTone} />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={`${sectionBase}${link.href}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-xl px-3.5 py-2 text-base transition-colors duration-200 ${
                    isActive ? "bg-current/8 font-[640]" : "hover:bg-current/8"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <Button asChild size="sm" variant={buttonTones[currentTone]} className="hidden lg:inline-flex">
            <WhatsAppLink message={WHATSAPP_CONTACT_MESSAGE} label="Contactanos" location="navigation_desktop">
              <WhatsAppIcon />
              Escribinos
            </WhatsAppLink>
          </Button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            className={`pesa pesa-boton grid h-11 w-11 place-items-center pb-1 lg:hidden ${
              currentTone === "clara" ? "pesa-clara" : "pesa-tinta"
            }`}
          >
            {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        inert={!isMenuOpen}
        className={`fixed inset-0 flex flex-col justify-between overflow-y-auto bg-cielo px-5 pb-8 pt-28 transition-[opacity,visibility] duration-300 lg:hidden ${
          isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Principal">
          <ul>
            {NAV_LINKS.map((link, index) => (
              <li key={link.href} className="border-b-2 border-tinta/12">
                <a
                  href={`${sectionBase}${link.href}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`titular block py-4 text-[2rem] ${isMenuOpen ? "cae" : ""}`}
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild size="lg" className="mt-8 w-full">
          <WhatsAppLink
            message={WHATSAPP_CONTACT_MESSAGE}
            label="Contactanos"
            location="navigation_mobile"
            onClick={() => setIsMenuOpen(false)}
          >
            <WhatsAppIcon className="h-6 w-6" />
            Escribinos por WhatsApp
          </WhatsAppLink>
        </Button>
      </div>
    </header>
  );
}
