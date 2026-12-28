"use client";

import { useEffect, useState } from "react";
import {
  COOKIE_BANNER_VISIBLE_EVENT,
  type CookieBannerVisibilityDetail,
} from "@/lib/cookie-consent";
import { trackMetaPixelContactLeadClick } from "@/lib/meta-pixel";
import { WHATSAPP_CONTACT_URL, WhatsAppIcon } from "./whatsapp";

export function FloatingWhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [cookieBannerHeight, setCookieBannerHeight] = useState(0);

  useEffect(() => {
    const hero = document.getElementById("inicio");

    if (!hero || typeof IntersectionObserver === "undefined") {
      let frameId: number | null = null;

      const updateVisibility = () => {
        setIsVisible(window.scrollY > 600);
        frameId = null;
      };

      const handleScroll = () => {
        if (frameId !== null) return;
        frameId = window.requestAnimationFrame(updateVisibility);
      };

      const initialFrame = window.requestAnimationFrame(updateVisibility);

      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("resize", handleScroll);

      return () => {
        window.cancelAnimationFrame(initialFrame);
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      };
    }

    // Se guarda en el inicio, en el contacto y donde ya haya un botón de WhatsApp a la vista.
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setIsVisible(onScreen.size === 0);
      },
      { threshold: 0 }
    );

    document
      .querySelectorAll('#inicio, #contacto, main a[href^="https://wa.me"]')
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleCookieBannerVisibility = (event: Event) => {
      const detail = (event as CustomEvent<CookieBannerVisibilityDetail>).detail;
      setCookieBannerHeight(detail?.visible ? detail.height : 0);
    };
    const initialFrame = window.requestAnimationFrame(() => {
      const isCookieBannerVisible = document.body.dataset.cookieBannerVisible === "true";
      const measuredHeight = Number(document.body.dataset.cookieBannerHeight ?? 0);
      setCookieBannerHeight(isCookieBannerVisible ? measuredHeight : 0);
    });

    window.addEventListener(COOKIE_BANNER_VISIBLE_EVENT, handleCookieBannerVisibility);

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener(COOKIE_BANNER_VISIBLE_EVENT, handleCookieBannerVisibility);
    };
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes whatsapp-float-pulse {
            0%, 76% {
              opacity: 0;
              transform: scale(1);
            }
            82% {
              opacity: 0.32;
            }
            100% {
              opacity: 0;
              transform: scale(1.65);
            }
          }

          @media (prefers-reduced-motion: no-preference) {
            .whatsapp-float-pulse {
              animation: whatsapp-float-pulse 4.8s ease-out infinite;
            }
          }
        `}
      </style>

      <a
        href={WHATSAPP_CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onClick={() =>
          trackMetaPixelContactLeadClick({
            label: "Contactar por WhatsApp",
            location: "floating_whatsapp_button",
            method: "whatsapp",
          })
        }
        style={{ bottom: cookieBannerHeight > 0 ? cookieBannerHeight + 24 : undefined }}
        className={`fixed bottom-4 right-4 z-30 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_rgba(37,211,102,0.28)] transition-[bottom,opacity,transform] duration-300 ease-out sm:bottom-6 sm:right-6 sm:h-[60px] sm:w-[60px] ${
          isVisible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <span className="whatsapp-float-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25D366]" />
        <span className="relative flex items-center justify-center">
          <WhatsAppIcon className="h-7 w-7" />
        </span>
      </a>
    </>
  );
}
