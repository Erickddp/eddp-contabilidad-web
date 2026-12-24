import type { Metadata } from "next";
import { Encabezado } from "@/components/paginas/Encabezado";
import { Legal } from "@/components/paginas/Legal";
import { aviso } from "@/content/legal";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default function Aviso() {
  return (
    <div data-forma="5" data-wa="general">
      <Encabezado etiqueta="Legal" titulo="Aviso de privacidad" texto="Última actualización: marzo de 2026." />
      <Legal secciones={aviso} />
    </div>
  );
}
