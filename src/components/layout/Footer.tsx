import Image from "next/image";
import Link from "next/link";
import { DoubleRule } from "@/components/hero/DoubleRule";
import { waLink } from "@/lib/whatsapp";
import { site } from "@/content/site.config";

const link =
  "inline-flex min-h-11 items-center text-blanco/72 transition-colors duration-150 hover:text-blanco";

export function Footer() {
  const year = new Date().getFullYear();
  // data-forma="5": la balanza del CTA se disuelve en nube al salir, para no quedar sobre el texto.
  return (
    <footer data-forma="5" data-inicio="top bottom" className="oscuro relative z-10 border-t border-blanco/10 bg-grafito pb-[calc(84px+env(safe-area-inset-bottom))] pt-12 text-sm text-blanco md:pb-12 md:pt-16 md:text-[15px]">
      <div className="contenedor">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Image src="/brand/logo.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
              <span className="font-display text-lg font-semibold tracking-tight">{site.brand}</span>
            </div>
            <p className="mt-4 text-blanco/72">
              C.P. {site.owner}
              {site.cedula ? <>. Cédula profesional {site.cedula}.</> : null}
            </p>
            <p className="mt-1 text-blanco/72">{site.locality}</p>
            <p className="mt-1 text-blanco/72">{site.hours}</p>
          </div>

          <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-sm font-semibold md:text-base">Servicios</h2>
              <ul className="mt-2">
                <li><Link className={link} href="/contabilidad">Contabilidad</Link></li>
                <li><Link className={link} href="/contabilidad#precios">Precios</Link></li>
                <li><Link className={link} href="/plantillas">Plantillas de Excel</Link></li>
                <li><Link className={link} href="/saldo-a-favor">Saldo a favor</Link></li>
                <li><Link className={link} href="/#paginas-web">Páginas web</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold md:text-base">Legal</h2>
              <ul className="mt-2">
                <li><Link className={link} href="/aviso-de-privacidad">Aviso de privacidad</Link></li>
                <li><Link className={link} href="/terminos">Términos y ética de IA</Link></li>
              </ul>
              <h2 className="mt-5 font-display text-sm font-semibold md:text-base">Más</h2>
              <ul className="mt-2">
                <li><Link className={link} href="/proyectos">Proyectos</Link></li>
                <li><a className={link} href={site.social.blog}>Blog</a></li>
                <li><Link className={link} href="/cv">CV</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold md:text-base">Contacto</h2>
              <ul className="mt-2">
                <li><a className={link} href={waLink("general")} target="_blank" rel="noopener">WhatsApp</a></li>
                <li><a className={link} href={`mailto:${site.email}`}>Correo</a></li>
                <li><a className={link} href={site.social.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
                <li><a className={link} href={site.social.facebook} target="_blank" rel="noopener">Facebook</a></li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Tercer y último uso de la doble raya: ancho completo, se dibuja una sola vez. */}
        <DoubleRule className="mt-10 block drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
        <p className="mt-6 text-sm text-blanco/72">
          © {year} {site.brand}
        </p>
      </div>
    </footer>
  );
}
