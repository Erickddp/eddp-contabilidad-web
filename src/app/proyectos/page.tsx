import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Encabezado } from "@/components/paginas/Encabezado";
import { TarjetaProyecto } from "@/components/paginas/TarjetaProyecto";
import { historial } from "@/content/historial";
import { proyectos } from "@/content/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Apps y herramientas fiscales que construí: Timbra, Inteligencia MX y más. Y el historial de las que ya retiré.",
  alternates: { canonical: "/proyectos" },
};

export default function Proyectos() {
  return (
    <div data-forma="5" data-wa="proyecto" className="pb-20 md:pb-28">
      <Encabezado
        etiqueta="Proyectos"
        titulo="Lo que construí"
        texto="Herramientas fiscales, automatizaciones y uno que otro juego."
      />
      <section aria-label="Proyectos vigentes" className="contenedor">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <li key={p.slug}>
              <TarjetaProyecto p={p} />
            </li>
          ))}
        </ul>
      </section>

      <section id="historial" className="contenedor scroll-mt-20 pt-20 md:pt-28">
        <h2 className="h2 legible">Historial</h2>
        <p className="legible mt-3 max-w-[60ch] text-blanco/75">
          Proyectos que ya no desarrollo. Aquí queda qué hacían, cómo los construí y qué los reemplazó.
        </p>
        <ul className="mt-8 border-t border-blanco/10">
          {historial.map((h) => (
            <li key={h.slug} className="border-b border-blanco/10">
              <Link href={`/proyectos/historial/${h.slug}`} className="group grid grid-cols-[96px_1fr] items-center gap-4 py-4 md:grid-cols-[168px_1fr_auto] md:gap-7">
                <span className="relative aspect-[16/10] overflow-hidden rounded-libro bg-grafito-2">
                  <Image src={h.gallery[0].image} alt="" fill sizes="168px" className={`object-cover grayscale transition duration-500 group-hover:grayscale-0 ${h.slug === "descarga-xml" ? "" : "object-left-top"}`} />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold leading-tight transition-colors group-hover:text-cielo-300 md:text-xl">{h.title}</span>
                  <span className="mt-1 block text-sm text-blanco/70 md:text-base">{h.subtitle}</span>
                </span>
                <span className="col-start-2 text-sm text-blanco/55 md:col-start-3">{h.period}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
