import type { Metadata } from "next";
import { Encabezado } from "@/components/paginas/Encabezado";
import { Legal } from "@/components/paginas/Legal";
import { terminos } from "@/content/legal";

export const metadata: Metadata = {
  title: "Términos de servicio y ética de IA",
  alternates: { canonical: "/terminos" },
};

export default function Terminos() {
  return (
    <div data-forma="5" data-wa="general">
      <Encabezado etiqueta="Legal" titulo="Términos de servicio y ética de IA" />
      <Legal secciones={terminos} />
    </div>
  );
}
