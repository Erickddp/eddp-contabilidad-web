// Textos de /saldo-a-favor. El precio y la fecha de la preventa están en pricing.ts.
import { saldoAFavor } from "./pricing";

const anio = saldoAFavor.ejercicio;
export const pesos = (n: number) => `$${n.toLocaleString("es-MX")}`;

export const enPreventa = (ahora = Date.now()) => ahora < Date.parse(saldoAFavor.fin);

export const deducciones = [
  { nombre: "Salud", texto: "Médicos, dentista, psicólogo, nutriólogo, hospital, análisis y lentes graduados." },
  { nombre: "Colegiaturas", texto: "De preescolar a bachillerato, con sus topes por nivel. También el transporte escolar obligatorio." },
  { nombre: "Hipoteca", texto: "Los intereses reales de tu crédito de casa (Infonavit, Fovissste o banco)." },
  { nombre: "Seguro de gastos médicos", texto: "Las primas que pagaste tú, no las que paga tu empresa." },
  { nombre: "Ahorro para el retiro", texto: "Aportaciones voluntarias a tu Afore o a un plan personal de retiro." },
  { nombre: "Donativos y funerales", texto: "Donativos a instituciones autorizadas y gastos funerarios." },
];

export const pasos = (preventa: boolean) => [
  {
    cuando: preventa ? "Diciembre" : "Hoy",
    nombre: "Apartas tu lugar",
    texto: `Me escribes por WhatsApp, te hago unas preguntas y pagas ${preventa ? `la preventa de ${pesos(saldoAFavor.preventa)}` : pesos(saldoAFavor.normal)}.`,
  },
  {
    cuando: "Enero a marzo",
    nombre: "Junto tus papeles",
    texto: "Descargo tus facturas del SAT y reviso tu constancia de sueldos. Tú solo me mandas lo que falte.",
  },
  {
    cuando: `Abril de ${anio + 1}`,
    nombre: "Presento y pido tu devolución",
    texto: "Hago tu declaración, la reviso contigo y la presento. Si hay saldo a favor, pido la devolución a tu cuenta.",
  },
];

export const incluye = [
  "Revisión de tus facturas y deducciones",
  "Cálculo de tu saldo a favor (o a cargo, sin sorpresas)",
  `Presentación ante el SAT en abril de ${anio + 1}`,
  "Solicitud de devolución a tu cuenta",
  "Te atiendo yo, directo por WhatsApp",
];

export const necesito = [
  "Tu RFC",
  "e.firma o contraseña del SAT",
  "CLABE de una cuenta a tu nombre",
  "Tus facturas (yo las busco en el SAT)",
];

export const dudas = (preventa: boolean) => [
  {
    p: "Si mi empresa ya hizo mi cálculo anual, ¿igual puedo declarar?",
    r: "Sí. Si no estás obligado, puedes presentar la anual de forma voluntaria precisamente para aplicar tus deducciones personales y pedir el saldo a favor.",
  },
  {
    p: "¿Cuánto me van a regresar?",
    r: "Depende de tu sueldo, de cuánto te retuvieron y de tus gastos con factura. No te prometo cifras antes de revisar; lo que sí te prometo es decirte el resultado antes de presentar.",
  },
  {
    p: "¿Y si me sale saldo a cargo?",
    r: "Te lo digo antes de presentar y vemos opciones. Por eso conviene revisarlo con tiempo y no el 29 de abril.",
  },
  ...(preventa
    ? [
        {
          p: "¿Por qué pagar en diciembre?",
          r: `Porque en abril se satura todo. Apartando ahora tienes tu lugar, pagas ${pesos(saldoAFavor.preventa)} en vez de ${pesos(saldoAFavor.normal)} y te da tiempo de juntar facturas que todavía puedes pedir.`,
        },
      ]
    : []),
];

export const mensajeBase = (preventa: boolean) =>
  `Hola Erick, vengo de tu página. Quiero ${preventa ? "la preventa de " : ""}mi declaración anual ${anio} (saldo a favor).`;
