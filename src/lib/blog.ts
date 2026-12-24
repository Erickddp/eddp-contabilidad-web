import { site } from "@/content/site.config";

export type Articulo = { titulo: string; url: string; fecha: string };

type Entrada = {
  title?: { $t?: string };
  published?: { $t?: string };
  link?: { rel: string; href: string }[];
};

/** Últimos artículos del blog (feed de Blogger). Se renueva cada hora; si falla, regresa vacío. */
export async function ultimosArticulos(n = 3): Promise<Articulo[]> {
  try {
    const r = await fetch(`${site.social.blog}/feeds/posts/default?alt=json&max-results=${n}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) return [];
    const data = (await r.json()) as { feed?: { entry?: Entrada[] } };
    return (data.feed?.entry ?? []).flatMap((e) => {
      const url = e.link?.find((l) => l.rel === "alternate")?.href;
      if (!url?.startsWith("http") || !e.title?.$t) return [];
      return [{ titulo: e.title.$t, url, fecha: e.published?.$t ?? "" }];
    });
  } catch {
    return [];
  }
}
