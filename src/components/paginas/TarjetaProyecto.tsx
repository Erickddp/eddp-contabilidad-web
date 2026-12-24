import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Proyecto } from "@/content/proyectos";

export function TarjetaProyecto({ p }: { p: Proyecto }) {
  const contenido = (
    <>
      <span className="relative m-px block aspect-[16/10] overflow-hidden rounded-t-[17px]">
        <Image src={p.imagen} alt={p.nombre} fill sizes="(min-width: 768px) 32vw, 92vw" className="object-cover object-top" />
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="flex items-start justify-between gap-3">
          <span className="font-display text-lg font-semibold leading-tight">{p.nombre}</span>
          {p.url ? (
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-blanco/50 group-hover:text-cielo" />
          ) : (
            <span className="shrink-0 text-xs text-ambar">{p.estado}</span>
          )}
        </span>
        <span className="mt-1 text-sm text-cielo-300">{p.linea}</span>
        <span className="mt-3 text-sm text-blanco/70">{p.texto}</span>
      </span>
    </>
  );
  const clase = "tarjeta foco borde-vivo group flex h-full flex-col";
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener" className={clase}>
      {contenido}
    </a>
  ) : (
    <div className={clase}>{contenido}</div>
  );
}
