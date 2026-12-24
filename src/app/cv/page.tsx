import type { Metadata } from "next";
import { Cv } from "@/components/paginas/Cv";
import { cvEs } from "@/content/cv";

export const metadata: Metadata = {
  title: "CV de Erick Domínguez: AI Engineer y Contador Público",
  description:
    "AI Engineer con formación de Contador Público. Automatización, agentes de IA y herramientas fiscales para finanzas y PyMEs. Disponible remoto, por proyecto u objetivo.",
  alternates: { canonical: "/cv", languages: { "es-MX": "/cv", en: "/cv/en" } },
};

export default function CvEspanol() {
  return <Cv t={cvEs} idioma="es" />;
}
