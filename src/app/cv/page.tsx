import type { Metadata } from "next";
import { Cv } from "@/components/paginas/Cv";
import { cvEs } from "@/content/cv";

export const metadata: Metadata = {
  title: "CV de Erick Domínguez: Contador Público, SAP Business One y automatización",
  description:
    "Contador Público titulado en CDMX. Cierre mensual, conciliaciones, impuestos, SAP Business One y automatización contable con Python y n8n.",
  alternates: { canonical: "/cv", languages: { "es-MX": "/cv", en: "/cv/en" } },
};

export default function CvEspanol() {
  return <Cv t={cvEs} idioma="es" />;
}
