"use client";

import type { ComponentProps } from "react";
import { trackMetaPixelContactLeadClick } from "@/lib/meta-pixel";
import { createWhatsAppUrl } from "./whatsapp";

type WhatsAppLinkProps = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  message: string;
  /** Nombre del evento en Meta. No incluir datos que escriba la persona. */
  label: string;
  location: string;
  service?: string;
};

export function WhatsAppLink({
  message,
  label,
  location,
  service,
  onClick,
  children,
  ...props
}: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      href={createWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        trackMetaPixelContactLeadClick({ label, location, method: "whatsapp", service });
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
