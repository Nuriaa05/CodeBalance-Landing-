/** Datos del sitio que usan los metadatos, el sitemap, robots y los datos estructurados. */

export const SITE_NAME = "CodeBalance";
/** Título en los resultados de Google: hasta unos 60 caracteres antes de que lo corte. */
export const SITE_TITLE = "Desarrollo web y marketing en Resistencia, Chaco | CodeBalance";
/** Título al compartir el link, donde la ciudad no hace falta. */
export const SHARE_TITLE = "CodeBalance: desarrollo web, marketing y finanzas para tu negocio";
export const SITE_DESCRIPTION =
  "Páginas web, tiendas online, sistemas, SEO y finanzas para tu negocio. Dos desarrolladores y una contadora desde Resistencia, Chaco, para todo el mundo.";

export const SHARE_IMAGE = {
  url: "/compartir.png",
  width: 1200,
  height: 630,
  alt: "CodeBalance: tu web, tu marketing y tus números, en equilibrio.",
};

export const CONTACT_EMAIL = "infocodebalance@gmail.com";
export const CONTACT_PHONE = "+5493625335330";
export const WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE.slice(1)}`;
export const INSTAGRAM_URL = "https://www.instagram.com/codebalance_/";

type SiteUrlEnv = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
};

/** Dirección pública del sitio, siempre con protocolo y sin barra final. */
export function resolveSiteUrl(env: SiteUrlEnv): string {
  const configured = env.NEXT_PUBLIC_SITE_URL?.trim() || env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (!configured) return "http://localhost:3000";

  const withProtocol = /^https?:\/\//.test(configured) ? configured : `https://${configured}`;
  return withProtocol.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

const organizationIdFor = (siteUrl: string) => `${siteUrl}/#organizacion`;

/** Datos estructurados: quiénes son y cómo se llama el sitio en los resultados. */
export function createStructuredData(siteUrl: string) {
  const organizationId = organizationIdFor(siteUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: `${siteUrl}/`,
        description: SITE_DESCRIPTION,
        // Google pide un logo de 112 px o más.
        logo: { "@type": "ImageObject", url: `${siteUrl}/apple-icon.png`, width: 180, height: 180 },
        image: `${siteUrl}/compartir.png`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Resistencia",
          addressRegion: "Chaco",
          addressCountry: "AR",
        },
        areaServed: "Worldwide",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: CONTACT_PHONE,
          url: WHATSAPP_URL,
          availableLanguage: "es",
        },
        sameAs: [INSTAGRAM_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#sitio`,
        name: SITE_NAME,
        url: `${siteUrl}/`,
        inLanguage: "es-AR",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

type ServicePage = {
  path: string;
  name: string;
  description: string;
  offers: readonly { name: string; description: string }[];
};

/** Datos estructurados de la página de un servicio, con su ruta desde el inicio. */
export function createServiceData(siteUrl: string, { path, name, description, offers }: ServicePage) {
  const url = `${siteUrl}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name,
        serviceType: name,
        description,
        url,
        areaServed: "Worldwide",
        provider: { "@id": organizationIdFor(siteUrl) },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name,
          itemListElement: offers.map((offer) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", ...offer },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

/** Escapa "<" para que ningún texto pueda cerrar la etiqueta <script>. */
export function serializeStructuredData(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
