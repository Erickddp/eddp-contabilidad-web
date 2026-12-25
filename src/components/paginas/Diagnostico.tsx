"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { conOrigen } from "./BotonSaldo";
import { saldoAFavor } from "@/content/pricing";
import { mensajeBase } from "@/content/saldo";
import { trackWhatsapp } from "@/lib/analytics";
import { waTexto } from "@/lib/whatsapp";

type Clave = "sueldo" | "factura" | "efirma";

const DOS_PATRONES = "Con dos o más patrones";
const DEJE = "Dejé de trabajar antes de diciembre";

const unicas: Record<Clave, { pregunta: string; opciones: string[] }> = {
  sueldo: {
    pregunta: `En ${saldoAFavor.ejercicio} trabajaste con sueldo (recibo de nómina)…`,
    opciones: ["Con un solo patrón", DOS_PATRONES, DEJE],
  },
  factura: {
    pregunta: "¿Pagaste con tarjeta o transferencia y pediste factura?",
    opciones: ["Sí, tengo facturas", "Algunas sí, otras no", "No"],
  },
  efirma: {
    pregunta: "¿Tienes e.firma o contraseña del SAT?",
    opciones: ["e.firma", "Solo contraseña", "No sé"],
  },
};

const gastosOpciones = [
  "Médico, dentista o psicólogo",
  "Lentes graduados",
  "Colegiaturas",
  "Hipoteca",
  "Seguro de gastos médicos",
  "Ahorro voluntario Afore",
];

/** Mismas reglas de puntos que tenía la landing original. Nada se guarda: todo sale por WhatsApp. */
function evaluar(r: Partial<Record<Clave, string>>, gastos: string[]) {
  const puntos =
    gastos.length * 2 +
    (r.factura === unicas.factura.opciones[0] ? 2 : r.factura === unicas.factura.opciones[1] ? 1 : 0) +
    (r.sueldo === DEJE ? 2 : 0);
  if (puntos >= 4)
    return { titulo: "Pinta muy bien", texto: "Tienes buenas probabilidades de saldo a favor. Aparta tu lugar y lo reviso." };
  if (puntos >= 2)
    return { titulo: "Vale la pena revisarlo", texto: "Con tus datos puede salir algo. Escríbeme y lo vemos." };
  return {
    titulo: "Revisémoslo juntos",
    texto: "Aun sin muchos gastos, si dejaste de trabajar o tuviste dos patrones conviene checarlo.",
  };
}

const opcion =
  "flex min-h-12 cursor-pointer items-center gap-3 rounded-libro border border-blanco/15 px-4 py-2.5 text-[15px] transition-colors hover:border-blanco/35 has-[:checked]:border-cielo has-[:checked]:bg-cielo/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cielo";

export function Diagnostico({ preventa }: { preventa: boolean }) {
  const [r, setR] = useState<Partial<Record<Clave, string>>>({});
  const [gastos, setGastos] = useState<string[]>([]);
  const [ver, setVer] = useState(false);
  const [aviso, setAviso] = useState(false);

  const grupo = (k: Clave) => (
    <fieldset>
      <legend className="font-display font-semibold">{unicas[k].pregunta}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {unicas[k].opciones.map((o) => (
          <label key={o} className={opcion}>
            <input type="radio" name={k} value={o} checked={r[k] === o} onChange={() => setR({ ...r, [k]: o })} className="h-4 w-4 shrink-0 accent-[#38bdf8]" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  const res = evaluar(r, gastos);
  const detalle = [
    "",
    "Mi diagnóstico:",
    `• Sueldo: ${r.sueldo ?? "sin contestar"}`,
    `• Gastos: ${gastos.join(", ") || "ninguno"}`,
    `• Facturas: ${r.factura ?? "sin contestar"}`,
    `• SAT: ${r.efirma ?? "sin contestar"}`,
  ].join("\n");
  // Solo se calcula ya con resultado a la vista (en el navegador).
  const enlace = ver ? waTexto(`${conOrigen(mensajeBase(preventa))}\n${detalle}`) : "";

  return (
    <form
      className="tarjeta space-y-8 p-5 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const vacio = !Object.keys(r).length && !gastos.length;
        setAviso(vacio);
        setVer(!vacio);
      }}
    >
      {grupo("sueldo")}
      <fieldset>
        <legend className="font-display font-semibold">
          ¿Qué pagaste en {saldoAFavor.ejercicio}? <span className="font-normal text-blanco/60">Marca todos.</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {gastosOpciones.map((g) => (
            <label key={g} className={opcion}>
              <input
                type="checkbox"
                checked={gastos.includes(g)}
                onChange={() => setGastos(gastos.includes(g) ? gastos.filter((x) => x !== g) : [...gastos, g])}
                className="h-4 w-4 shrink-0 accent-[#38bdf8]"
              />
              {g}
            </label>
          ))}
        </div>
      </fieldset>
      {grupo("factura")}
      {grupo("efirma")}

      {!ver && (
        <button type="submit" className="h-12 w-full cursor-pointer rounded-full bg-cielo px-7 font-semibold text-black transition-colors hover:bg-cielo-300 sm:w-auto">
          Ver mi resultado
        </button>
      )}
      <div role="status">
        {aviso && !ver && <p className="text-ambar">Contesta al menos una pregunta.</p>}
        {ver && (
          <div className="rounded-libro border border-cielo/40 bg-cielo/10 p-5">
            <p className="font-display text-xl font-semibold">{res.titulo}</p>
            <p className="mt-1 text-blanco/80">{res.texto}</p>
            {r.sueldo === DOS_PATRONES && (
              <p className="mt-3 text-blanco/80">
                Con dos patrones casi siempre estás obligado a presentar la anual, así que mejor hacerla bien y a tiempo.
              </p>
            )}
            <Button href={enlace} external className="mt-5 w-full sm:w-auto" onClick={() => trackWhatsapp("diagnostico", "general")}>
              Mandar mi diagnóstico
            </Button>
          </div>
        )}
      </div>
    </form>
  );
}
