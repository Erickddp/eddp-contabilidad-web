"use client";

import { Button } from "@/components/ui/Button";
import { trackWhatsapp } from "@/lib/analytics";
import { waTexto } from "@/lib/whatsapp";

/** Agrega "[origen: …]" con utm_source/src y utm_content/ad, como en la landing original de anuncios. */
export function conOrigen(mensaje: string): string {
  const q = new URLSearchParams(window.location.search);
  const origen = [q.get("utm_source") || q.get("src"), q.get("utm_content") || q.get("ad")].filter(Boolean).join("/");
  return origen ? `${mensaje} [origen: ${origen}]` : mensaje;
}

/** Botón de WhatsApp de /saldo-a-favor: el origen del anuncio se añade al hacer clic. */
export function BotonSaldo({
  mensaje,
  children,
  ...resto
}: {
  mensaje: string;
  children: React.ReactNode;
  variant?: "primario" | "secundario";
  className?: string;
}) {
  return (
    <span
      className="contents"
      onClickCapture={(e) => {
        const a = (e.target as HTMLElement).closest("a");
        if (a) a.href = waTexto(conOrigen(mensaje));
      }}
    >
      <Button href={waTexto(mensaje)} external onClick={() => trackWhatsapp("saldo-a-favor", "general")} {...resto}>
        {children}
      </Button>
    </span>
  );
}
