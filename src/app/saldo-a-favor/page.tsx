import type { Metadata } from "next";
import { Check } from "lucide-react";
import { BotonSaldo } from "@/components/paginas/BotonSaldo";
import { Diagnostico } from "@/components/paginas/Diagnostico";
import { Encabezado } from "@/components/paginas/Encabezado";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { saldoAFavor } from "@/content/pricing";
import { deducciones, dudas, enPreventa, incluye, mensajeBase, necesito, pasos, pesos } from "@/content/saldo";

// Se regenera cada 10 minutos para que el precio cambie solo al terminar la preventa.
export const revalidate = 600;

export const metadata: Metadata = {
  title: `Saldo a favor ${saldoAFavor.ejercicio}: declaración anual para asalariados`,
  description: `Si trabajas con sueldo y pagaste médico, dentista, colegiaturas o hipoteca en ${saldoAFavor.ejercicio}, puede que el SAT te deba dinero. Revísalo en 30 segundos.`,
  alternates: { canonical: "/saldo-a-favor" },
};

export default function SaldoAFavor() {
  const preventa = enPreventa();
  const precio = pesos(preventa ? saldoAFavor.preventa : saldoAFavor.normal);
  const mensaje = mensajeBase(preventa);

  return (
    <div data-forma="5" data-wa="general" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1240px] xl:grid xl:grid-cols-12 xl:items-end">
        <div className="xl:col-span-8">
          <Encabezado
            etiqueta={`Declaración anual ${saldoAFavor.ejercicio}`}
            titulo={
              <>
                Tu sueldo ya pagó impuestos.{" "}
                <span className="brillo-metal pb-[0.08em]">Recupera lo que pagaste de más.</span>
              </>
            }
            texto="Si pagaste médico, dentista, colegiaturas, lentes o hipoteca, es muy posible que el SAT te deba dinero. Yo hago tu declaración y tramito tu saldo a favor."
          >
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <Button href="#diagnostico">Ver si me sale saldo a favor</Button>
              <BotonSaldo mensaje={mensaje} variant="secundario">Escribirme por WhatsApp</BotonSaldo>
            </div>
          </Encabezado>
        </div>
        <aside className="contenedor pb-12 xl:col-span-4 xl:pb-14 xl:pl-0 xl:pt-[calc(var(--nav-h)+24px)]">
          <div className="tarjeta borde-vivo activo p-6">
            <p className="text-sm text-blanco/70">{preventa ? "Preventa, solo en diciembre" : "Precio fijo"}</p>
            <p className="mt-1 flex items-baseline gap-3 font-display">
              <span className="text-5xl font-extrabold tracking-[-0.04em]">{precio}</span>
              {preventa && <s className="text-xl text-blanco/50">{pesos(saldoAFavor.normal)}</s>}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-blanco/80">
              {incluye.map((i) => (
                <li key={i} className="flex gap-2.5">
                  <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-cielo" />
                  {i}
                </li>
              ))}
            </ul>
            {preventa && <p className="mt-5 text-sm text-ambar">Pagando antes del 31 de diciembre. Desde enero, {pesos(saldoAFavor.normal)}.</p>}
          </div>
        </aside>
      </div>

      <section id="diagnostico" className="contenedor scroll-mt-20 pt-6">
        <h2 className="h2 legible">¿Te sale saldo a favor?</h2>
        <p className="legible mb-7 mt-3 max-w-[58ch] text-blanco/75">
          Cuatro preguntas y te digo si vale la pena. Tus respuestas me llegan por WhatsApp; aquí no se guarda nada.
        </p>
        <Diagnostico preventa={preventa} />
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <h2 className="h2 legible max-w-[20ch]">Qué gastos te pueden regresar dinero</h2>
        <p className="legible mt-3 max-w-[64ch] text-blanco/75">
          Cuentan si están a tu nombre (o de tu pareja, hijos o papás que dependan de ti), los pagaste con tarjeta o transferencia y tienes la factura.
        </p>
        <dl className="mt-8 grid gap-x-10 border-t border-blanco/10 md:grid-cols-2">
          {deducciones.map((d) => (
            <div key={d.nombre} className="border-b border-blanco/10 py-5">
              <dt className="font-display text-lg font-semibold">{d.nombre}</dt>
              <dd className="mt-1 text-blanco/70">{d.texto}</dd>
            </div>
          ))}
        </dl>
        {preventa && (
          <p className="mt-6 max-w-[70ch] text-ambar">
            Pide ya tus facturas: muchos doctores, dentistas y ópticas solo te facturan dentro del mes o del año. Sin factura, ese gasto no cuenta.
          </p>
        )}
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <h2 className="h2 legible">Tú me escribes, yo me encargo</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {pasos(preventa).map((p) => (
            <li key={p.nombre} className="border-t-2 border-cielo pt-4">
              <p className="text-sm text-cielo-300">{p.cuando}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{p.nombre}</h3>
              <p className="mt-2 text-blanco/70">{p.texto}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-14 font-display text-xl font-semibold">Lo único que necesito de ti</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {necesito.map((n) => (
            <li key={n} className="rounded-full border border-blanco/15 bg-negro/60 px-4 py-2 text-sm">{n}</li>
          ))}
        </ul>
      </section>

      <section className="contenedor pt-20 md:pt-28">
        <h2 className="h2 legible">Preguntas frecuentes</h2>
        <div className="mt-6 max-w-[820px]">
          <Accordion items={dudas(preventa).map((d) => ({ q: d.p, a: d.r }))} />
        </div>
        <BotonSaldo mensaje={mensaje} className="pulso mt-10 w-full sm:w-auto">Apartar mi declaración por {precio}</BotonSaldo>
        <p className="mt-6 max-w-[70ch] text-sm text-blanco/60">
          La información de esta página es general. El resultado de tu declaración depende de tus datos y de las reglas vigentes del SAT.
        </p>
      </section>
    </div>
  );
}
