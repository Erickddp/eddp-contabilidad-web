import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Encabezado } from "@/components/paginas/Encabezado";
import { Button } from "@/components/ui/Button";
import { historial } from "@/content/historial";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return historial.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const h = historial.find((x) => x.slug === slug);
  if (!h) return {};
  return { title: `${h.title}, historial`, description: h.summary, alternates: { canonical: `/proyectos/historial/${slug}` } };
}

export default async function Historico({ params }: Props) {
  const { slug } = await params;
  const h = historial.find((x) => x.slug === slug);
  if (!h) notFound();

  return (
    <article data-forma="5" data-wa="proyecto" className="pb-20 md:pb-28">
      <Encabezado etiqueta={h.period} titulo={h.title} texto={h.summary}>
        <p className="mt-4 text-sm text-ambar">{h.demo ? "Archivado, con la demo en línea" : "Ya no está en línea"}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {h.successor && (
            <Button href={h.successor.url} external>
              Hoy es {h.successor.title}
            </Button>
          )}
          {h.demo && (
            <Button href={h.demo} external variant="secundario">
              Abrir la demo
            </Button>
          )}
        </div>
      </Encabezado>

      <div className="contenedor">
        <ul className={`grid gap-4 ${h.gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
          {h.gallery.map((g) => (
            <li key={g.image} className="overflow-hidden rounded-vidrio border border-blanco/10 bg-grafito">
              <Image src={g.image} alt={g.alt} width={1280} height={800} sizes="(min-width: 768px) 60vw, 92vw" className="max-h-[640px] w-full object-contain" />
              <p className="px-4 py-3 text-sm text-blanco/60">{g.alt}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {h.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-semibold">{s.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-blanco/80 marker:text-cielo">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </section>
          ))}
          <section>
            <h2 className="font-display text-xl font-semibold">Tecnología</h2>
            <p className="mt-4 text-blanco/80">{h.stack.join(", ")}.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold">Documentación original</h2>
            <ul className="mt-3">
              {h.docs.map((d) => (
                <li key={d.url}>
                  <a href={d.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center underline decoration-cielo underline-offset-4">
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <Link href="/proyectos#historial" className="mt-12 inline-flex min-h-11 items-center gap-2 text-blanco/75 hover:text-blanco">
          <ArrowLeft size={16} aria-hidden="true" /> Volver al historial
        </Link>
      </div>
    </article>
  );
}
