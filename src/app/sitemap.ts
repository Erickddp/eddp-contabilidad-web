import type { MetadataRoute } from "next";
import { historial } from "@/content/historial";
import { plantillas } from "@/content/plantillas";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "/",
    "/contabilidad",
    "/saldo-a-favor",
    "/plantillas",
    ...plantillas.map((p) => `/plantillas/${p.slug}`),
    "/proyectos",
    "/cv",
    "/cv/en",
    "/aviso-de-privacidad",
    "/terminos",
    ...historial.map((h) => `/proyectos/historial/${h.slug}`),
  ];
  return rutas.map((r) => ({ url: `${SITE_URL}${r}`, lastModified: new Date() }));
}
