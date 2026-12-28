import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FloatingWhatsAppButton } from "@/components/landing/floating-whatsapp-button";
import { FooterSection } from "@/components/landing/footer-section";
import { Navigation } from "@/components/landing/navigation";
import type { Service } from "@/lib/services";
import { SHARE_IMAGE, SITE_NAME, SITE_URL, createServiceData, serializeStructuredData } from "@/lib/site";

export function createServiceMetadata({ path, title, description }: Service): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title,
      description,
      siteName: SITE_NAME,
      locale: "es_AR",
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

/** Marco común de las páginas de servicio: datos para buscadores, menú y pie. */
export function ServiceShell({ service, children }: { service: Service; children: ReactNode }) {
  const { path, name, description, options } = service;
  const structuredData = createServiceData(SITE_URL, {
    path,
    name,
    description,
    offers: options.map((option) => ({ name: option.name, description: option.description })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(structuredData) }}
      />
      <Navigation sectionBase="/" />
      <main>{children}</main>
      <FooterSection sectionBase="/" />
      <FloatingWhatsAppButton />
    </>
  );
}
