import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { TarjetaProyecto } from "@/components/paginas/TarjetaProyecto";
import { automatizacion, caminos, paginasWeb, portada, temasBlog } from "@/content/inicio";
import { proyectos } from "@/content/proyectos";
import { site } from "@/content/site.config";
import { ultimosArticulos } from "@/lib/blog";
import { waLink } from "@/lib/whatsapp";
import retrato from "../../public/images/portada.webp";

export const revalidate = 3600;

const fechaCorta = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric", timeZone: "America/Mexico_City" }) : "";

export default async function Inicio() {
  const articulos = await ultimosArticulos();

  return (
    <>
      {/* Portada: el retrato tiene fondo negro y se funde con la página. */}
      <section data-forma="5" data-wa="general" className="relative overflow-hidden">
        <div className="retrato-portada absolute inset-x-0 top-0 h-[62svh] lg:left-auto lg:right-0 lg:h-full lg:w-[52%]">
          <Image
            src={retrato}
            alt={`${site.owner}, ${site.title}`}
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-[50%_12%]"
          />
        </div>
        <div className="contenedor relative flex min-h-svh flex-col justify-end pb-[calc(96px+env(safe-area-inset-bottom))] pt-[46svh] md:pb-24 lg:justify-center lg:pb-16 lg:pt-[var(--nav-h)]">
          <Etiqueta>{portada.etiqueta}</Etiqueta>
          <h1 className="legible mt-3 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.045em] md:mt-5">
            <span className="brillo-metal pb-[0.06em]">Erick</span>
            <br />
            Domínguez
            <br />
            Del Prado
          </h1>
          <p className="legible mt-4 max-w-[34ch] text-lg leading-snug text-blanco/80 md:mt-6 md:text-2xl">{portada.frase}</p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3 md:mt-8">
            <Button href="#servicios">Ver qué puedo hacer por ti</Button>
            <Button href="/proyectos" variant="secundario">Ver lo que construí</Button>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-blanco/60">
            {portada.datos.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="servicios" data-wa="general" className="relative scroll-mt-16 py-16 md:py-24">
        <div className="contenedor">
          <h2 className="h2 legible max-w-[20ch]">Tu negocio, en regla y en línea</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 md:gap-4">
            {caminos.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  data-tilt
                  className="tarjeta foco borde-vivo group flex h-full flex-col p-5 transition-transform duration-300 md:min-h-56 md:p-7"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="max-w-[18ch] font-display text-xl font-semibold leading-tight tracking-[-0.02em] md:text-2xl">{c.titulo}</span>
                    <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-blanco/50 transition-colors group-hover:text-cielo" />
                  </span>
                  <span className="mt-3 max-w-[46ch] text-blanco/70">{c.texto}</span>
                  <span className="mt-auto pt-5 font-semibold text-cielo-300">{c.dato}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="paginas-web" data-wa="pagina" className="relative scroll-mt-16 border-t border-blanco/10 bg-grafito/80 py-16 md:py-24">
        <div className="contenedor">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
            <div>
              <h2 className="h2 max-w-[18ch]">{paginasWeb.titulo}</h2>
              <p className="mt-3 max-w-[56ch] text-blanco/75">{paginasWeb.texto}</p>
            </div>
            <Button href={waLink("pagina")} external className="mt-6 w-full sm:w-auto lg:mt-0">Cotizar mi página</Button>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {paginasWeb.trabajos.map((t) => {
              const contenido = (
                <>
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-[17px]">
                    <Image src={t.imagen} alt={`Página de ${t.nombre}`} fill sizes="(min-width: 768px) 32vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
                  </span>
                  <span className="mt-3 flex items-center justify-between gap-3">
                    <span className="font-display font-semibold">{t.nombre}</span>
                    {t.url && <ArrowUpRight size={16} aria-hidden="true" className="text-blanco/50 group-hover:text-cielo" />}
                  </span>
                  <span className="block text-sm text-blanco/60">{t.giro}</span>
                </>
              );
              return (
                <li key={t.nombre}>
                  {t.url ? (
                    <a href={t.url} target="_blank" rel="noopener" className="group block">{contenido}</a>
                  ) : (
                    <div className="group">{contenido}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <dl className="mt-10 grid gap-x-8 border-t border-blanco/10 sm:grid-cols-2 lg:grid-cols-4">
            {paginasWeb.precios.map((p) => (
              <div key={p.nombre} className="flex items-baseline justify-between gap-3 border-b border-blanco/10 py-4 lg:block">
                <dt className="text-sm text-blanco/70">{p.nombre}</dt>
                <dd className="font-display text-lg font-semibold lg:mt-1 lg:text-2xl">
                  <span className="text-sm font-normal text-blanco/60">desde </span>
                  {p.desde}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[70ch] text-sm text-blanco/60">{paginasWeb.incluye}</p>
        </div>
      </section>

      <section id="proyectos" data-wa="automatizar" className="relative scroll-mt-16 py-16 md:py-24">
        <div className="contenedor">
          <h2 className="h2 legible">Lo que construí</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {proyectos.filter((p) => p.destacado).map((p) => (
              <li key={p.slug}>
                <TarjetaProyecto p={p} />
              </li>
            ))}
          </ul>
          <Link href="/proyectos" className="legible mt-6 inline-flex min-h-11 items-center underline decoration-cielo underline-offset-4 hover:decoration-2">
            Ver todos los proyectos y el historial
          </Link>

          <div className="tarjeta mt-10 p-6 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">{automatizacion.titulo}</h3>
              <p className="mt-2 max-w-[60ch] text-blanco/70">{automatizacion.texto}</p>
            </div>
            <Button href={waLink("automatizar")} external variant="secundario" className="mt-5 w-full md:mt-0 md:w-auto">Platicar mi idea</Button>
          </div>
        </div>
      </section>

      <section id="blog" data-wa="general" className="relative border-t border-blanco/10 py-16 md:py-24">
        <div className="contenedor lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="h2 legible max-w-[14ch]">Fiscal, negocios e IA sin rodeos</h2>
            <p className="legible mt-3 max-w-[48ch] text-blanco/75">Noticias que sí le pegan a tu caja, explicadas en el blog.</p>
            <Button href={site.social.blog} external variant="secundario" className="mt-6">Ir al blog</Button>
          </div>
          <div className="mt-8 lg:col-span-7 lg:mt-0">
            {articulos.length > 0 && (
              <ul className="border-t border-blanco/10">
                {articulos.map((a) => (
                  <li key={a.url} className="border-b border-blanco/10">
                    <a href={a.url} target="_blank" rel="noopener" className="group block py-5">
                      <span className="text-sm text-blanco/55">{fechaCorta(a.fecha)}</span>
                      <span className="mt-1 block font-display text-lg font-semibold leading-snug transition-colors group-hover:text-cielo-300">{a.titulo}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-5 flex flex-wrap gap-2">
              {temasBlog.map((t) => (
                <li key={t}>
                  <a href={`${site.social.blog}/search/label/${encodeURIComponent(t)}`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-blanco/15 bg-negro/60 px-4 text-sm text-blanco/80 hover:border-cielo/60 hover:text-blanco">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
