import type { NextConfig } from "next";

/** Direcciones anteriores → su página en erickddp.com. Actúan cuando ese dominio apunta a este proyecto. */
const SITIO = "https://erickddp.com";
const antes = (host: string, source: string, destination: string) => ({
  source,
  has: [{ type: "host" as const, value: host }],
  destination: `${SITIO}${destination}`,
  permanent: true,
});

const nextConfig: NextConfig = {
  /** El cobro y la entrega de /plantillas los hace n8n; aquí solo se muestran bajo erickddp.com. */
  async rewrites() {
    const n8n = "https://n8n.erickddp.com/webhook";
    return [
      { source: "/plantillas/comprar", destination: `${n8n}/plantillas-comprar` },
      { source: "/plantillas/descarga", destination: `${n8n}/plantillas-descarga` },
    ];
  },
  async redirects() {
    return [
      antes("clientes.erickddp.com", "/:path*", "/contabilidad"),
      antes("web.erickddp.com", "/:path*", "/saldo-a-favor"),
      antes("proyectos.erickddp.com", "/historial/:slug", "/proyectos/historial/:slug"),
      antes("proyectos.erickddp.com", "/:path*", "/proyectos"),
      antes("cv.erickddp.com", "/assets/cv.pdf", "/docs/cv.pdf"),
      antes("cv.erickddp.com", "/assets/cv-en.pdf", "/docs/cv-en.pdf"),
      antes("cv.erickddp.com", "/:path*", "/cv"),
      // Páginas .html del erickddp.com anterior
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/aviso-privacidad.html", destination: "/aviso-de-privacidad", permanent: true },
      { source: "/legal.html", destination: "/terminos", permanent: true },
      { source: "/manifiesto.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
