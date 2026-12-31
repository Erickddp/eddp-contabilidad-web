"use client";

import { usePathname } from "next/navigation";
import { BotonComprar } from "@/components/plantillas/BotonComprar";
import { pesos, plantillas } from "@/content/plantillas";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CalendarDays } from "lucide-react";
import { bookingLink, waLink } from "@/lib/whatsapp";
import { trackBooking, trackWhatsapp } from "@/lib/analytics";

/** Barra inferior fija en móvil. Se oculta con el menú abierto (html[data-menu=open]). */
export function MobileActionBar() {
  const booking = bookingLink();
  const pathname = usePathname();
  // En la ficha de una plantilla la barra vende esa plantilla.
  const plantilla = plantillas.find((p) => pathname === `/plantillas/${p.slug}`);
  const wa = pathname.startsWith("/plantillas") ? "plantilla" : "general";
  return (
    <div
      className="barra-movil oscuro fixed inset-x-0 bottom-0 z-40 border-t border-blanco/10 bg-negro/92 px-[var(--gutter)] pt-3 md:hidden"
      style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-2 gap-3">
        <Button
          href={waLink(wa)}
          external
          variant={plantilla ? "secundario" : "primario"}
          className="!px-4"
          icon={<WhatsAppIcon size={18} />}
          onClick={() => trackWhatsapp("barra-movil", wa)}
        >
          WhatsApp
        </Button>
        {plantilla ? (
          <BotonComprar slug={plantilla.slug} precio={plantilla.precio} className="!px-4">
            Comprar {pesos(plantilla.precio)}
          </BotonComprar>
        ) : (
          <Button
            href={booking.href}
            external={booking.external}
            variant="secundario"
            className="!px-4"
            icon={<CalendarDays size={18} aria-hidden="true" />}
            onClick={() => trackBooking("barra-movil")}
          >
            Agendar
          </Button>
        )}
      </div>
    </div>
  );
}
