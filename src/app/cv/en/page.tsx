import type { Metadata } from "next";
import { Cv } from "@/components/paginas/Cv";
import { cvEn } from "@/content/cv";

export const metadata: Metadata = {
  title: "Erick Domínguez: Accountant, SAP Business One and automation",
  description:
    "Licensed public accountant in Mexico City. Month-end close, reconciliations, taxes, SAP Business One and accounting automation with Python and n8n.",
  alternates: { canonical: "/cv/en", languages: { "es-MX": "/cv", en: "/cv/en" } },
};

export default function CvIngles() {
  return <Cv t={cvEn} idioma="en" />;
}
