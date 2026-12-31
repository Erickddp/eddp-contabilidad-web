import Image from "next/image";
import { site } from "@/content/site.config";
import retrato from "../../../public/images/portada.webp";

export function Autor() {
  return (
    <section className="contenedor py-16 md:py-24">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
        <Image src={retrato} alt={site.owner} sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[4/3] w-full rounded-vidrio object-cover object-[60%_12%]" />
        <div>
          <h2 className="h2 legible">Las hace un contador público</h2>
          <p className="legible mt-4 max-w-[56ch] text-blanco/80">
            Soy {site.owner}. Si tienes una duda sobre la plantilla, me escribes a mí.
          </p>
          <ul className="mt-6 divide-y divide-blanco/10 border-y border-blanco/10 text-blanco/80">
            <li className="flex flex-wrap items-center justify-between gap-x-4 py-3">
              Cédula profesional {site.cedula}
              <a href="/docs/constancia-cedula.pdf" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-cielo-300 underline underline-offset-4">
                Ver constancia de la SEP
              </a>
            </li>
            <li className="py-3">{site.stats.years}</li>
            <li className="py-3">{site.locality}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
