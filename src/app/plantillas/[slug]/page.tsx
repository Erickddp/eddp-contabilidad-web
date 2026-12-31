import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Autor } from "@/components/plantillas/Autor";
import { BotonComprar } from "@/components/plantillas/BotonComprar";
import { Libro } from "@/components/plantillas/Libro";
import { VideoPlantilla } from "@/components/plantillas/VideoPlantilla";
import { Accordion } from "@/components/ui/Accordion";
import { pesos, plantillas, preguntas } from "@/content/plantillas";
import { SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return plantillas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = plantillas.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.nombre} en Excel`,
    description: `${p.descripcion} ${pesos(p.precio)}, IVA incluido.`,
    alternates: { canonical: `/plantillas/${slug}` },
    openGraph: { title: `${p.nombre} en Excel`, description: p.descripcion, url: `/plantillas/${slug}`, images: [p.hojas[0].img] },
  };
}

function Renglones({ filas, entrada }: { filas: [string, string][]; entrada?: boolean }) {
  return filas.map(([k, v]) => (
    <div key={k} className="flex justify-between gap-4 border-b border-[#dbe2ec]">
      <dt className="py-2.5 pl-4">{k}</dt>
      <dd className={`cifras min-w-[42%] px-4 py-2.5 text-right font-semibold ${entrada ? "bg-[#fff6d6] text-[#1d3fb8]" : ""}`}>{v}</dd>
    </div>
  ));
}

export default async function DetallePlantilla({ params }: Props) {
  const { slug } = await params;
  const p = plantillas.find((x) => x.slug === slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.nombre} (plantilla de Excel)`,
    description: p.descripcion,
    image: p.hojas.map((h) => `${SITE_URL}${h.img}`),
    brand: { "@type": "Brand", name: "EDDP Servicios" },
    offers: { "@type": "Offer", price: p.precio, priceCurrency: "MXN", availability: "https://schema.org/InStock", url: `${SITE_URL}/plantillas/${p.slug}` },
  };

  return (
    <div data-forma="5" data-wa="plantilla" className="pb-20 md:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="contenedor pt-[calc(var(--nav-h)+16px)] md:pt-[calc(var(--nav-h)+32px)]">
        <Link href="/plantillas" className="inline-flex min-h-11 items-center gap-2 text-sm text-blanco/75 hover:text-blanco">
          <ArrowLeft size={16} aria-hidden="true" />
          Todas las plantillas
        </Link>
        <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div className="lg:col-start-2 lg:row-start-1">
            <h1 className="legible font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">{p.nombre}</h1>
            <p className="legible mt-4 text-blanco/80 md:text-lg">{p.linea}</p>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="cifras font-display text-4xl font-bold">{pesos(p.precio)}</span>
              <span className="text-sm text-blanco/65">IVA incluido, pago único</span>
            </p>
            <BotonComprar slug={p.slug} precio={p.precio} className="mt-5 w-full">Comprar y descargar</BotonComprar>
            <p className="mt-3 text-sm text-blanco/65">Pagas con Mercado Pago: tarjeta, transferencia o efectivo.</p>
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <Libro prioridad hojas={p.hojas.map((h) => ({ ...h, archivo: p.archivo }))} />
          </div>
          <ul className="space-y-3 border-t border-blanco/10 pt-6 text-[15px] text-blanco/85 lg:col-start-2 lg:row-start-2">
            {p.incluye.map((x) => (
              <li key={x} className="flex gap-3">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-cielo" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="contenedor pt-20 md:pt-28">
        <div className={p.video ? "grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] lg:gap-16" : ""}>
          <div>
            <h2 className="h2 legible">Tú escribes esto. Lo demás sale solo.</h2>
            <p className="legible mt-3 text-blanco/70">{p.ejemplo.nota}. Es el ejemplo que viene en el archivo.</p>
            <dl className="mt-7 overflow-hidden rounded-libro bg-white text-[15px] text-[#10244a]">
              <Renglones filas={p.ejemplo.escribes} entrada />
              <div className="h-3 bg-[#10244a]" aria-hidden="true" />
              <Renglones filas={p.ejemplo.calcula} />
              <div className="flex justify-between gap-4 bg-[#f0bd6a] px-4 py-3.5 text-lg font-bold">
                <dt>{p.ejemplo.total[0]}</dt>
                <dd className="cifras">{p.ejemplo.total[1]}</dd>
              </div>
            </dl>
          </div>
          {p.video && <div className="mx-auto w-full max-w-[280px]"><VideoPlantilla p={p} /></div>}
        </div>
      </section>

      <section className="contenedor grid gap-10 pt-20 md:grid-cols-3 md:pt-28">
        <div>
          <h2 className="text-xl font-semibold">Para quién es</h2>
          <ul className="mt-4 space-y-2.5 text-blanco/80">{p.para.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Qué no hace</h2>
          <ul className="mt-4 space-y-2.5 text-blanco/80">{p.limites.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Cómo se probó</h2>
          <p className="mt-4 text-blanco/80">Se compararon {p.prueba} con un cálculo hecho aparte, fuera de Excel. No hubo diferencias.</p>
        </div>
      </section>

      <Autor />

      <section className="contenedor">
        <h2 className="h2 legible">Antes de comprar</h2>
        <div className="mt-6"><Accordion items={preguntas} /></div>
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <h2 className="h2 legible">Otras plantillas</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {plantillas.filter((x) => x.slug !== p.slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/plantillas/${x.slug}`} className="tarjeta foco block h-full">
                <Image src={x.hojas[0].img} alt="" width={x.hojas[0].w} height={x.hojas[0].h} sizes="(min-width: 1024px) 24vw, 46vw" className="aspect-[16/10] w-full bg-white object-cover object-top" />
                <span className="flex flex-wrap items-center justify-between gap-x-3 p-4 font-semibold">{x.corto}<span className="cifras">{pesos(x.precio)}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
