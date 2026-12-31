import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Autor } from "@/components/plantillas/Autor";
import { BotonComprar } from "@/components/plantillas/BotonComprar";
import { Libro } from "@/components/plantillas/Libro";
import { VideoPlantilla } from "@/components/plantillas/VideoPlantilla";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { pagina, paquete, pesos, plantillas, preguntas } from "@/content/plantillas";
import { site } from "@/content/site.config";
import { waLink } from "@/lib/whatsapp";

const descripcion = "Nómina 2027, finiquito 2027, pensión IMSS, inventario y conciliación bancaria en Excel, sin macros. $149 cada una, IVA incluido. Pagas y descargas.";

export const metadata: Metadata = {
  title: "Plantillas de Excel para contadores y negocios",
  description: descripcion,
  alternates: { canonical: "/plantillas" },
  openGraph: { title: pagina.titulo, description: descripcion, url: "/plantillas", images: ["/images/plantillas/ventas-1.webp"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Plantillas() {
  // La de ventas abre el libro de la portada porque trae gráfica.
  const portada = [...plantillas.filter((p) => p.slug === "ventas"), ...plantillas.filter((p) => p.slug !== "ventas")];
  return (
    <div data-forma="5" data-wa="plantilla" className="pb-20 md:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="contenedor grid items-center gap-8 pt-[calc(var(--nav-h)+32px)] lg:min-h-[min(860px,100svh)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <h1 className="legible font-display text-[clamp(2.3rem,4.4vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">{pagina.titulo}</h1>
          <p className="legible mt-5 max-w-[48ch] text-blanco/80 md:text-lg">{pagina.texto}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:flex-nowrap">
            <Button href="#catalogo">Ver las cinco plantillas</Button>
            <Button href={waLink("plantilla")} external variant="secundario" className="max-md:!hidden" icon={<WhatsAppIcon size={18} />}>Tengo una duda</Button>
          </div>
          <p className="legible mt-6 max-w-[48ch] text-sm text-blanco/65">
            $149 cada una, IVA incluido, pago único. Hechas por el C.P. {site.owner}, cédula {site.cedula}.
          </p>
        </div>
        <Libro prioridad hojas={portada.map((p) => ({ ...p.hojas[0], nombre: p.corto, archivo: p.archivo }))} />
      </div>

      <section id="catalogo" className="contenedor scroll-mt-20 pt-20 md:pt-28">
        <h2 className="h2 legible">Elige la que necesitas</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-6">
          {plantillas.map((p, i) => (
            <li key={p.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-3 lg:col-span-2"}>
              <article className="tarjeta foco flex h-full flex-col">
                <Link href={`/plantillas/${p.slug}`} aria-label={`Ver por dentro: ${p.nombre}`} className="m-px block overflow-hidden rounded-t-[17px] bg-white">
                  <Image
                    src={p.hojas[0].img}
                    alt={p.hojas[0].alt}
                    width={p.hojas[0].w}
                    height={p.hojas[0].h}
                    sizes="(min-width: 768px) 48vw, 92vw"
                    className={`w-full object-cover object-top ${i < 2 ? "aspect-[16/9]" : "aspect-[4/3]"}`}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="text-xl font-semibold leading-tight">{p.nombre}</h3>
                  <p className="mt-2 text-[15px] text-blanco/75">{p.linea}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-5">
                    <span className="cifras font-display text-2xl font-bold">{pesos(p.precio)}</span>
                    <span className="ml-auto flex gap-2">
                      <Button href={`/plantillas/${p.slug}`} size="sm" variant="fantasma">Ver por dentro</Button>
                      <BotonComprar slug={p.slug} precio={p.precio} size="sm">Comprar</BotonComprar>
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 rounded-vidrio bg-[#10244a] p-6 md:col-span-3 md:p-8 lg:col-span-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold leading-tight">{paquete.nombre}</h3>
              <p className="mt-2 text-blanco/80">{paquete.texto}</p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <span className="cifras font-display text-3xl font-bold">{pesos(paquete.precio)}</span>
              <BotonComprar slug={paquete.slug} precio={paquete.precio}>Comprar las dos</BotonComprar>
            </div>
          </li>
        </ul>
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <h2 className="h2 legible">Míralas en video</h2>
        <p className="legible mt-3 max-w-[56ch] text-blanco/75">Grabaciones de cada plantilla en uso, de unos veinte segundos y con datos inventados.</p>
        <ul className="sin-barra -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] md:mx-0 md:grid md:grid-cols-4 md:px-0">
          {plantillas.filter((p) => p.video).map((p) => (
            <li key={p.slug} className="w-[62vw] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none">
              <VideoPlantilla p={p} />
              <Link href={`/plantillas/${p.slug}`} className="mt-2 inline-flex min-h-11 items-center font-semibold hover:text-cielo-300">{p.corto}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <h2 className="h2 legible">Las cuentas ya se revisaron</h2>
            <p className="legible mt-4 max-w-[48ch] text-blanco/80">
              Antes de venderla, cada plantilla se llenó con casos inventados al azar y su resultado se comparó con un cálculo hecho aparte, fuera de Excel.
            </p>
          </div>
          <div>
            <table className="w-full rounded-libro bg-white text-left text-[#10244a]">
              <thead className="text-sm">
                <tr className="bg-[#10244a] text-white">
                  <th scope="col" className="rounded-tl-libro px-4 py-3 font-semibold">Plantilla</th>
                  <th scope="col" className="px-4 py-3 font-semibold max-md:hidden">Qué se comparó</th>
                  <th scope="col" className="rounded-tr-libro px-4 py-3 text-right font-semibold">Diferencias</th>
                </tr>
              </thead>
              <tbody className="text-[15px]">
                {plantillas.map((p) => (
                  <tr key={p.slug} className="border-b border-[#dbe2ec] last:border-0">
                    <th scope="row" className="px-4 py-3 align-top font-semibold">
                      {p.corto}
                      <span className="block text-sm font-normal text-[#3b4a68] md:hidden">{p.prueba}</span>
                    </th>
                    <td className="px-4 py-3 align-top text-[#3b4a68] max-md:hidden">{p.prueba}</td>
                    <td className="cifras px-4 py-3 text-right align-top font-bold">0</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-blanco/60">Pruebas del 31 de diciembre de 2026. Se cuenta como diferencia más de 2 centavos, o más de 50 centavos en el valor total del inventario.</p>
          </div>
        </div>
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <h2 className="h2 legible">Cómo la recibes</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {pagina.pasos.map((s, i) => (
            <li key={s.t} className="border-t-2 border-cielo pt-5">
              <h3 className="text-lg font-semibold">{i + 1}. {s.t}</h3>
              <p className="mt-2 text-blanco/75">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <Autor />

      <section className="contenedor lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <div>
          <h2 className="h2 legible">Antes de comprar</h2>
          <p className="mt-4 text-blanco/75">
            ¿Otra duda? <a href={waLink("plantilla")} target="_blank" rel="noopener" className="text-cielo-300 underline underline-offset-4">Escríbeme por WhatsApp</a>.
          </p>
        </div>
        <div className="mt-6 lg:mt-0"><Accordion items={preguntas} /></div>
      </section>
    </div>
  );
}
