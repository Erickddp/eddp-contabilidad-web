import type { MetadataRoute } from "next";
import { historial } from "@/content/historial";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "/",
    "/contabilidad",
    "/saldo-a-favor",
    "/proyectos",
    "/cv",
    "/cv/en",
    "/aviso-de-privacidad",
    "/terminos",
    ...historial.map((h) => `/proyectos/historial/${h.slug}`),
  ];
  return rutas.map((r) => ({ url: `${SITE_URL}${r}`, lastModified: new Date() }));
}
