"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { Hoja } from "@/content/plantillas";

export type Pestana = Hoja & { archivo: string };

/**
 * Libro de Excel que se puede hojear: la captura real de cada hoja y, abajo, sus pestañas.
 * En teléfono la hoja se desliza de lado, como en Excel, para que las cifras se lean.
 */
export function Libro({ hojas, prioridad = false }: { hojas: Pestana[]; prioridad?: boolean }) {
  const [i, setI] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogo = useRef<HTMLDialogElement>(null);
  const h = hojas[i];

  const mover = (e: KeyboardEvent) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const n = (i + paso + hojas.length) % hojas.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <figure className="overflow-hidden rounded-libro bg-[#e9edf3] text-[#10244a] shadow-[0_30px_80px_-20px_rgba(56,189,248,0.35)]">
      <figcaption className="flex h-11 items-center justify-between gap-3 bg-[#10244a] pl-4 pr-1 text-sm text-white">
        <span className="truncate">{h.archivo}</span>
        <button
          type="button"
          onClick={() => dialogo.current?.showModal()}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-md px-3 text-white/85 hover:text-white"
        >
          <Maximize2 size={15} aria-hidden="true" />
          Ampliar
        </button>
      </figcaption>
      <div
        id={`${id}-hoja`}
        role="tabpanel"
        aria-label={`Hoja ${h.nombre}`}
        tabIndex={0}
        className="aspect-[4/3] overflow-x-auto overflow-y-hidden bg-white"
      >
        {hojas.map((x, n) => (
          <Image
            key={x.img}
            src={x.img}
            alt={x.alt}
            width={x.w}
            height={x.h}
            priority={prioridad && n === 0}
            sizes="(min-width: 1024px) 720px, 620px"
            className={`h-auto w-[600px] max-w-none md:w-full ${n === i ? "" : "hidden"}`}
          />
        ))}
      </div>
      <div role="tablist" aria-label="Hojas del archivo" onKeyDown={mover} className="sin-barra flex overflow-x-auto border-t border-[#c6cfdc]">
        {hojas.map((x, n) => (
          <button
            key={x.img}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-controls={`${id}-hoja`}
            tabIndex={n === i ? 0 : -1}
            onClick={() => setI(n)}
            className={`h-11 shrink-0 cursor-pointer whitespace-nowrap border-r border-[#c6cfdc] px-4 text-sm font-semibold transition-colors ${
              n === i ? "bg-white text-[#10244a] shadow-[inset_0_-3px_0_#0ea5e9]" : "text-[#4a5a78] hover:bg-white/60"
            }`}
          >
            {x.nombre}
          </button>
        ))}
      </div>
      <dialog
        ref={dialogo}
        aria-label={`${h.nombre}, ampliada`}
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && dialogo.current?.close()}
        className="m-auto w-[min(1200px,94vw)] overflow-hidden rounded-libro bg-white p-0 text-[#10244a] backdrop:bg-black/80"
      >
        <div className="flex h-12 items-center justify-between gap-3 bg-[#10244a] pl-4 pr-1 text-sm text-white">
          <span className="truncate">{h.nombre}</span>
          <button
            type="button"
            onClick={() => dialogo.current?.close()}
            className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-md px-3 text-white/85 hover:text-white"
          >
            <X size={18} aria-hidden="true" />
            Cerrar
          </button>
        </div>
        <div tabIndex={0} aria-label="Hoja ampliada, se desliza" role="region" className="max-h-[calc(92dvh-48px)] overflow-auto overscroll-contain">
          <Image src={h.img} alt={h.alt} width={h.w} height={h.h} sizes="1200px" className="h-auto w-full min-w-[900px] max-w-none" />
        </div>
      </dialog>
    </figure>
  );
}
