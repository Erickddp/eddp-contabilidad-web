"use client";

import { Button } from "@/components/ui/Button";
import { comprarHref } from "@/content/plantillas";
import { track } from "@/lib/analytics";

/** Enlace normal (no <Link>): cada visita a /plantillas/comprar crea un cobro, así que no debe precargarse. */
export function BotonComprar({
  slug, precio, children, size, variant, className,
}: {
  slug: string; precio: number; children: React.ReactNode; size?: "md" | "sm"; variant?: "primario" | "secundario"; className?: string;
}) {
  return (
    <Button
      href={comprarHref(slug)}
      size={size}
      variant={variant}
      className={className}
      onClick={() => track("begin_checkout", { currency: "MXN", value: precio, item_id: slug })}
    >
      {children}
    </Button>
  );
}
