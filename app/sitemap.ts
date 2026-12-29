import type { MetadataRoute } from "next";
import { SERVICE_LIST } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Se genera en el build: la fecha es la de la última publicación.
  const lastModified = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      images: [`${SITE_URL}/compartir.png`, `${SITE_URL}/about-team.webp`],
    },
    ...SERVICE_LIST.map((service) => ({ url: `${SITE_URL}${service.path}`, lastModified })),
  ];
}
