import type { ReactNode } from "react";
import { Etiqueta } from "@/components/ui/Etiqueta";

/** Encabezado común de las páginas interiores. */
export function Encabezado({
  etiqueta,
  titulo,
  texto,
  children,
}: {
  etiqueta: string;
  titulo: ReactNode;
  texto?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="contenedor pb-10 pt-[calc(var(--nav-h)+40px)] md:pb-14 md:pt-[calc(var(--nav-h)+72px)]">
      <Etiqueta>{etiqueta}</Etiqueta>
      <h1 className="legible mt-3 max-w-[18ch] font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
        {titulo}
      </h1>
      {texto && <p className="legible mt-4 max-w-[58ch] text-blanco/75 md:text-lg">{texto}</p>}
      {children}
    </header>
  );
}
