import Image from "next/image";
import Link from "next/link";
import { Encabezado } from "@/components/paginas/Encabezado";
import { Button } from "@/components/ui/Button";
import type { CvClave, CvTextos } from "@/content/cv";
import { site } from "@/content/site.config";
import { waLink } from "@/lib/whatsapp";
import retrato from "../../../public/images/portada.webp";

const puestos: { fecha: CvClave; lugar: string | CvClave; rol: CvClave; puntos: CvClave[] }[] = [
  { fecha: "exp.r.date", lugar: "Grupo Radio Centro, CDMX", rol: "exp.r.role", puntos: ["exp.r.b1", "exp.r.b2", "exp.r.b3"] },
  { fecha: "exp.0.date", lugar: "EDDP Servicios", rol: "exp.0.role", puntos: ["exp.0.b1", "exp.0.b2", "exp.0.b3"] },
  { fecha: "exp.1.date", lugar: "Corporativo Dormimundo, CDMX", rol: "exp.1.role", puntos: ["exp.1.b1", "exp.1.b2", "exp.1.b3"] },
  { fecha: "exp.2.date", lugar: "PINFRA PDI, CDMX", rol: "exp.2.role", puntos: ["exp.2.b1", "exp.2.b2"] },
];

export function Cv({ t, idioma }: { t: CvTextos; idioma: "es" | "en" }) {
  const en = idioma === "en";
  const cifras: [string, CvClave][] = [["6+", "stat.years"], ["86+", "stat.companies"], ["14+", "stat.parallel"]];
  const stack: [CvClave, string[]][] = [
    ["stack.ai", ["LLMs", "n8n", "Python", t["stack.agents"], "APIs / Webhooks", "GitHub", "Linux CLI"]],
    ["stack.data", ["SQL", "Power BI", "Business Intelligence", t["stack.web"], "Notion", "Google Workspace", t["stack.sec"]]],
    ["stack.fin", ["CFDI 4.0", "SAT / DIOT", t["stack.tax"], t["stack.fs"], t["stack.rec"], "SAP B1", "Dynamics 365", "Aspel COI", "Odoo"]],
  ];
  const cursos: [number, CvClave][] = [[12, "certs.sec"], [11, "certs.tax"], [9, "certs.ai"], [8, "certs.priv"], [7, "certs.fin"], [5, "certs.auto"]];

  return (
    <article lang={idioma} data-forma="5" data-wa="proyecto" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1240px] lg:grid lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <Encabezado etiqueta={`${t["hero.role2"]} · SAP Business One`} titulo={site.owner} texto={t["hero.lead"]}>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <Button href={en ? "/docs/cv-en.pdf" : "/docs/cv.pdf"} external>{t["hero.cta3"]}</Button>
              <Button href={waLink("proyecto")} external variant="secundario">{t["hero.cta2"]}</Button>
              <Link href={en ? "/cv" : "/cv/en"} hrefLang={en ? "es" : "en"} className="inline-flex min-h-12 items-center justify-center px-3 underline decoration-cielo underline-offset-4">
                {en ? "Ver en español" : "Read in English"}
              </Link>
            </div>
          </Encabezado>
        </div>
        <div className="contenedor lg:col-span-4 lg:pl-0 lg:pt-[var(--nav-h)]">
          <Image src={retrato} alt={site.owner} sizes="(min-width: 1024px) 380px, 92vw" className="aspect-[4/3] w-full rounded-vidrio object-cover object-[50%_14%] lg:aspect-[4/5]" />
        </div>
      </div>

      <div className="contenedor">
        <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-blanco/10 py-6 md:gap-10">
          {cifras.map(([n, k]) => (
            <div key={k} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-xs text-blanco/65 md:text-sm">{t[k]}</dt>
              <dd className="font-display text-3xl font-extrabold tracking-[-0.04em] md:text-5xl">{n}</dd>
            </div>
          ))}
        </dl>

        <section className="pt-16 md:pt-24">
          <h2 className="h2 legible max-w-[22ch]">{t["value.title"]}</h2>
          <p className="legible mt-3 max-w-[60ch] text-blanco/75">{t["value.lead"]}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {([1, 2, 3] as const).map((n) => (
              <div key={n} className="border-t border-blanco/20 pt-4">
                <h3 className="font-display text-lg font-semibold">{t[`value.${n}.t`]}</h3>
                <p className="mt-2 text-blanco/70">{t[`value.${n}.d`]}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="experiencia" className="pt-16 md:pt-24">
          <h2 className="h2 legible max-w-[22ch]">{t["exp.title"]}</h2>
          <ol className="mt-8 border-t border-blanco/10">
            {puestos.map((p) => (
              <li key={p.fecha} className="grid gap-x-10 gap-y-2 border-b border-blanco/10 py-7 md:grid-cols-[210px_1fr]">
                <p className="text-sm text-cielo-300">{t[p.fecha]}</p>
                <div>
                  <h3 className="font-display text-lg font-semibold md:text-xl">{t[p.rol]}</h3>
                  <p className="text-blanco/65">{p.lugar}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-blanco/80 marker:text-cielo">
                    {p.puntos.map((k) => (
                      <li key={k}>{t[k]}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li className="grid gap-x-10 gap-y-2 border-b border-blanco/10 py-7 md:grid-cols-[210px_1fr]">
              <p className="text-sm text-cielo-300">2019 – 2022</p>
              <div>
                <h3 className="font-display text-lg font-semibold md:text-xl">{t["exp.3.role"]}</h3>
                <p className="text-blanco/65">{t["exp.3.place"]}</p>
                <p className="mt-3 text-blanco/80">{t["exp.3.d"]}</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="pt-16 md:pt-24">
          <h2 className="h2 legible">{t["stack.title"]}</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {stack.map(([k, items]) => (
              <div key={k}>
                <dt className="font-display text-lg font-semibold">{t[k]}</dt>
                <dd className="mt-2 text-blanco/75">{items.join(", ")}.</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pt-16 md:pt-24">
          <h2 className="h2 legible">{t["edu.title"]}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="tarjeta p-6">
              <p className="text-sm text-cielo-300">{t["edu.done"]}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">{t["edu.cp"]}</h3>
              <p className="text-blanco/65">CESCIJUC</p>
              <p className="mt-3 text-blanco/80">
                {t["edu.license"]} {site.cedula},{" "}
                <a href="/docs/constancia-cedula.pdf" target="_blank" className="underline decoration-cielo underline-offset-4">{t["edu.verify"]}</a>
              </p>
            </div>
            <div className="tarjeta p-6">
              <p className="text-sm text-cielo-300">{t["edu.ongoing"]}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">{t["edu.ai"]}</h3>
              <p className="text-blanco/65">UTEL Universidad</p>
            </div>
          </div>
          <h3 className="mt-10 font-display text-xl font-semibold">{t["certs.title"]}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-blanco/75">
            {cursos.map(([n, k]) => (
              <li key={k}><strong className="text-blanco">{n}</strong> {t[k]}</li>
            ))}
          </ul>
          <a href={site.social.certificaciones} target="_blank" rel="noopener" className="mt-3 inline-flex min-h-11 items-center underline decoration-cielo underline-offset-4">{t["certs.all"]}</a>
        </section>

        <section className="pt-16 md:pt-24">
          <h2 className="h2 legible max-w-[24ch]">{t["work.title"]}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {([1, 2, 3] as const).map((n) => (
              <div key={n} className="border-t border-blanco/20 pt-4">
                <h3 className="font-display text-lg font-semibold">{t[`work.${n}.t`]}</h3>
                <p className="mt-2 text-blanco/70">{t[`work.${n}.d`]}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 border-t border-blanco/10 pt-10">
            <h2 className="h2 legible max-w-[20ch]">{t["contact.title"]}</h2>
            <p className="legible mt-3 text-blanco/75">{t["contact.lead"]}</p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <Button href={waLink("proyecto")} external>WhatsApp</Button>
              <Button href={`mailto:${site.email}`} variant="secundario">{t["contact.mail"]}</Button>
              <Button href={site.social.linkedin} external variant="fantasma">LinkedIn</Button>
              <Button href={site.social.github} external variant="fantasma">GitHub</Button>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
