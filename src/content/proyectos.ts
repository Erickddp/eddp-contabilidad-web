export type Proyecto = {
  slug: string;
  nombre: string;
  linea: string;
  texto: string;
  imagen: string;
  url?: string;
  estado: "En línea" | "En desarrollo" | "Guía";
  /** Sale en la portada */
  destacado?: boolean;
};

/** Lo que está vivo. Lo retirado va en historial.ts. */
export const proyectos: Proyecto[] = [
  {
    slug: "timbra",
    nombre: "Timbra",
    linea: "Factura CFDI 4.0 y cierra el mes",
    texto: "Revisa cada factura antes de timbrar y, con tus XML, arma el cierre: lo que cobraste, lo que gastaste, ISR e IVA.",
    imagen: "/images/proyectos/timbra.jpg",
    url: "https://factura.erickddp.com",
    estado: "En línea",
    destacado: true,
  },
  {
    slug: "inteligencia-mx",
    nombre: "Inteligencia MX",
    linea: "Leyes, cifras y reglas fiscales con su fuente",
    texto: "Consulta pública de leyes mexicanas, cifras de ley por fecha y reglas de cálculo. Orientación técnica, no asesoría.",
    imagen: "/images/proyectos/inteligencia-mx.jpg",
    url: "https://erickddp.github.io/inteligencia-mx/",
    estado: "En línea",
    destacado: true,
  },
  {
    slug: "vecinos-rateros",
    nombre: "Vecinos rateros",
    linea: "Juego web multijugador",
    texto: "Métete a la casa de tus amigos y róbales lo más sagrado. Aunque estén dormidos.",
    imagen: "/images/proyectos/vecinos-rateros.jpg",
    url: "https://juego-production-ccd9b83b.up.railway.app",
    estado: "En línea",
    destacado: true,
  },
  {
    slug: "plataformas-digitales",
    nombre: "Plataformas digitales: ISR e IVA",
    linea: "Guía para creadores, apps y servicios en línea",
    texto: "Cómo tributan los ingresos de Uber, Didi, Airbnb, YouTube o TikTok, con ejemplos de retenciones y pagos definitivos.",
    imagen: "/images/proyectos/pd3.jpg",
    url: "https://drive.google.com/file/d/17H7a9TwP9DWh6dlgweFWqukx5I2hdZZN/view?usp=sharing",
    estado: "Guía",
  },
  {
    slug: "conthabil",
    nombre: "ContHabil",
    linea: "Contabilidad RESICO automatizada",
    texto: "Una app para llevar la contabilidad de personas y empresas en RESICO.",
    imagen: "/images/proyectos/conthabil.jpg",
    estado: "En desarrollo",
  },
];
