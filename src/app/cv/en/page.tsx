import type { Metadata } from "next";
import { Cv } from "@/components/paginas/Cv";
import { cvEn } from "@/content/cv";

export const metadata: Metadata = {
  title: "Erick Domínguez: AI Engineer & CPA",
  description:
    "AI Engineer with a CPA background. Automation, AI agents and tax tools for finance teams and SMBs. Available remote, per project or goal-based.",
  alternates: { canonical: "/cv/en", languages: { "es-MX": "/cv", en: "/cv/en" } },
};

export default function CvIngles() {
  return <Cv t={cvEn} idioma="en" />;
}
