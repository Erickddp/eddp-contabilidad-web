// Textos de la portada de erickddp.com.
import { plans, saldoAFavor } from "./pricing";
import { site } from "./site.config";

const pesos = (n: number) => `$${n.toLocaleString("es-MX")}`;

export const portada = {
  etiqueta: "Contador público · Inteligencia artificial",
  frase: "Construyo el puente entre las finanzas y la tecnología que viene.",
  datos: [`Cédula ${site.cedula}`, "Más de 6 años", "Más de 86 empresas administradas"],
};

/** Las cuatro puertas de entrada del sitio. */
export const caminos = [
  {
    titulo: "Contabilidad y estrategia fiscal",
    texto: "Declaraciones, nómina y un plan legal para pagar lo justo.",
    dato: `Desde ${pesos(plans[0].monthly!)} al mes`,
    href: "/contabilidad",
  },
  {
    titulo: "Declaración anual con saldo a favor",
    texto: `Si en ${saldoAFavor.ejercicio} tuviste sueldo y gastos médicos, colegiaturas o hipoteca, revisa si te toca devolución.`,
    dato: "Diagnóstico gratis",
    href: "/saldo-a-favor",
  },
  {
    titulo: "Páginas web y tiendas en línea",
    texto: "Sitios rápidos, hechos para celular y con botón directo a WhatsApp.",
    dato: "Desde $1,800",
    href: "/#paginas-web",
  },
  {
    titulo: "Facturación con Timbra",
    texto: "Facturas CFDI 4.0 sin renta mensual. Pagas los timbres que usas y no vencen.",
    dato: "$890 por 1,000 timbres",
    href: "https://factura.erickddp.com",
  },
];

export const paginasWeb = {
  titulo: "Páginas que ya están vendiendo",
  texto: "Cada sitio se diseña desde cero para el negocio y sus clientes, con lo legal y lo fiscal resuelto desde el primer día.",
  trabajos: [
    { nombre: "ASR Renovables", giro: "Energía solar", imagen: "/images/portafolio/renovables.webp", url: "https://renovablesasr.com" },
    { nombre: "Drunk G.O.A.T.", giro: "Cerveza artesanal", imagen: "/images/portafolio/goatbeer.webp", url: "https://goat-beer.vercel.app/" },
    { nombre: "The Gala", giro: "Invitación digital, cliente privado", imagen: "/images/portafolio/thegala.webp" },
  ] as { nombre: string; giro: string; imagen: string; url?: string }[],
  precios: [
    { nombre: "Landing page", desde: "$1,800" },
    { nombre: "Sitio completo", desde: "$3,800" },
    { nombre: "Tienda en línea", desde: "$7,500" },
    { nombre: "Mantenimiento opcional", desde: "$300/mes" },
  ],
  incluye: "Incluye aviso de privacidad, términos y condiciones, y orientación contable para no llevarte sorpresas con el SAT.",
};

export const automatizacion = {
  titulo: "Automatización e IA para tu negocio",
  texto: "Clasificación de gastos, reportes automáticos, chatbots y conexiones entre tus herramientas, siempre con supervisión humana.",
};

export const temasBlog = ["CFDI", "RESICO", "IVA", "Inteligencia Artificial", "Comercio exterior", "Finanzas personales"];
