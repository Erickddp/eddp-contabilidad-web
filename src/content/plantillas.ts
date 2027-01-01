/**
 * Plantillas de Excel a la venta en /plantillas.
 * El cobro y la entrega los hace el flujo de n8n "EDDP Plantillas": si cambias un precio aquí,
 * cámbialo también ahí (nodos "Armar pedido" y "Decidir entrega"); el que se cobra es el de n8n.
 * Las cifras de `ejemplo` salen del archivo "Ejemplo lleno" que recibe el comprador.
 */
export type Hoja = { nombre: string; img: string; w: number; h: number; alt: string };

export type Plantilla = {
  slug: string;
  nombre: string;
  corto: string;
  archivo: string;
  precio: number;
  linea: string;
  descripcion: string;
  para: string[];
  incluye: string[];
  limites: string[];
  hojas: Hoja[];
  ejemplo: { nota: string; escribes: [string, string][]; calcula: [string, string][]; total: [string, string] };
  prueba: string;
  video?: { src: string; poster: string };
};

const hoja = (slug: string, n: number, nombre: string, w: number, h: number, alt: string): Hoja => ({
  nombre, img: `/images/plantillas/${slug}-${n}.webp`, w, h, alt,
});
const video = (slug: string) => ({ src: `/media/plantillas/${slug}.mp4`, poster: `/images/plantillas/video-${slug}.webp` });

export const plantillas: Plantilla[] = [
  {
    slug: "nomina",
    nombre: "Nómina y costo del trabajador 2027",
    corto: "Nómina 2027",
    archivo: "Nomina y costo del trabajador 2027.xlsx",
    precio: 149,
    linea: "Escribes el salario. Sale el neto, las retenciones y lo que esa persona le cuesta a la empresa.",
    descripcion: "Plantilla de Excel para calcular nómina 2027: ISR, subsidio, IMSS, neto y costo para el patrón, hasta 50 personas.",
    para: ["Negocios que pagan nómina sin un sistema", "Contadores que revisan el cálculo de alguien más", "Quien quiere saber cuánto cuesta contratar"],
    incluye: [
      "Semanal, quincenal o mensual, hasta 50 personas",
      "Tarifas de ISR, salario mínimo y cuotas del IMSS de 2027",
      "Horas extra con la regla de 2027: dobles, triples y lo exento de ISR",
      "Zona general y frontera norte",
      "Cuotas del patrón, impuesto sobre nómina y provisiones",
      "Recibo interno listo para imprimir",
    ],
    limites: ["No timbra el CFDI de nómina", "El recibo es de control interno"],
    hojas: [
      hoja("nomina", 5, "Recibo", 1700, 992, "Recibo de nómina con sueldo, horas extra, deducciones y neto a pagar de $8,798.08"),
      hoja("nomina", 6, "Personas", 1700, 671, "Hoja donde se escribe nombre, zona, salario diario y prestaciones de cada persona"),
      hoja("nomina", 9, "Horas extra", 1700, 342, "Horas extra por semana, separadas en dobles y triples, con lo exento y lo gravado"),
      hoja("nomina", 8, "Costo patrón", 1700, 547, "Cuotas del patrón y costo de cada persona para la empresa"),
      hoja("nomina", 7, "Nómina", 1700, 355, "Cálculo de nómina de todo el personal en una hoja"),
    ],
    ejemplo: {
      nota: "Quincena de una persona inventada",
      escribes: [["Salario diario", "$600.00"], ["Días pagados", "15"], ["Horas extra", "7"], ["Otros ingresos", "$500.00"], ["Otros descuentos", "$300.00"]],
      calcula: [["Sueldo", "$9,000.00"], ["Horas extra al doble", "$1,050.00"], ["ISR", "−$1,209.60"], ["IMSS del trabajador", "−$242.32"]],
      total: ["Neto a pagar", "$8,798.08"],
    },
    prueba: "500 resultados de neto y costo, con horas extra al azar",
    video: video("nomina"),
  },
  {
    slug: "finiquito",
    nombre: "Finiquito y liquidación 2027",
    corto: "Finiquito 2027",
    archivo: "Finiquito y liquidacion 2027.xlsx",
    precio: 149,
    linea: "Con ISR, parte exenta y recibo para firma. Cada regla trae su artículo de ley.",
    descripcion: "Plantilla de Excel para calcular finiquito y liquidación 2027 con ISR, parte exenta y recibo para imprimir, hasta 50 personas.",
    para: ["Patrones que van a dar de baja a alguien", "Contadores y áreas de recursos humanos", "Trabajadores que quieren revisar su cálculo"],
    incluye: [
      "Renuncia, despido justificado o injustificado, rescisión y fin de contrato",
      "Hasta 50 personas en un archivo",
      "Salario mínimo 2026 y 2027, general y frontera norte",
      "Tarifa de ISR publicada para 2027",
      "Recibo con lo exento y lo gravado por separado",
    ],
    limites: ["No sustituye la revisión de tu abogado si hay un juicio"],
    hojas: [
      hoja("finiquito", 1, "Recibo", 1700, 1532, "Recibo de liquidación con importe, parte exenta, parte gravada, ISR y neto de $156,109.73"),
      hoja("finiquito", 2, "Personas", 1700, 583, "Hoja donde se escriben fechas, motivo de la baja y salario de cada persona"),
      hoja("finiquito", 3, "Cálculo", 1700, 405, "Cálculo de cada baja, concepto por concepto"),
      hoja("finiquito", 4, "Parámetros", 1700, 907, "Salarios mínimos, UMA y reglas de la LFT y la LISR con su artículo"),
    ],
    ejemplo: {
      nota: "Despido injustificado de una persona inventada, casi 9 años de servicio",
      escribes: [["Fecha de ingreso", "12/03/2018"], ["Último día", "15/01/2027"], ["Motivo", "Despido injustificado"], ["Salario diario", "$650.00"]],
      calcula: [["Sueldo, vacaciones y aguinaldo", "$30,207.19"], ["Indemnización de 3 meses", "$61,785.62"], ["Prima de antigüedad", "$72,901.38"], ["ISR", "−$8,784.46"]],
      total: ["Neto a pagar", "$156,109.73"],
    },
    prueba: "50 bajas con fechas, motivos y salarios al azar",
    video: video("finiquito"),
  },
  {
    slug: "pension",
    nombre: "Pensión IMSS Ley 73 y Modalidad 40",
    corto: "Pensión IMSS",
    archivo: "Pension IMSS Ley 73 y Modalidad 40.xlsx",
    precio: 149,
    linea: "Cuánto te tocaría al mes sin y con Modalidad 40, lo que cuesta pagarla y en cuántos meses la recuperas.",
    descripcion: "Plantilla de Excel para estimar la pensión del IMSS por Ley 73 y comparar si conviene la Modalidad 40, de los 60 a los 65 años.",
    para: ["Quien empezó a cotizar antes del 1 de julio de 1997", "Familias que están decidiendo si pagar Modalidad 40", "Contadores que asesoran a quien se va a pensionar"],
    incluye: [
      "Compara 25 combinaciones de salario y meses de Modalidad 40",
      "Compara la pensión de los 60 a los 65 años",
      "Costo de Modalidad 40 mes por mes, con los porcentajes de 2027 a 2030",
      "Salario promedio de las últimas 250 semanas",
      "Mide en UMA o en salario mínimo",
      "Cada paso con su artículo de la Ley del Seguro Social",
    ],
    limites: ["Es una estimación, no la resolución del IMSS", "Trae la UMA de 2026; cuando salga la de 2027, el archivo actualizado va sin costo"],
    hojas: [
      hoja("pension", 1, "Simulador", 1700, 1670, "Simulador con pensión mensual de $11,753.40 sin Modalidad 40 y $23,916.25 con ella"),
      hoja("pension", 4, "Comparar opciones", 1700, 1595, "Pensión, costo y meses para recuperarlo con 5 salarios y 5 plazos de Modalidad 40"),
      hoja("pension", 2, "Edades", 1700, 676, "Pensión según la edad de retiro, de los 60 a los 65 años"),
      hoja("pension", 3, "Pagos Modalidad 40", 1700, 1436, "Pagos de Modalidad 40 mes por mes"),
    ],
    ejemplo: {
      nota: "Persona inventada que se retira a los 60 años",
      escribes: [["Semanas cotizadas", "1,250"], ["Salario diario promedio", "$590.10"], ["Salario en Modalidad 40", "$2,000.00"], ["Meses que pagaría", "36"]],
      calcula: [["Pensión sin Modalidad 40", "$11,753.40"], ["Pensión con Modalidad 40", "$23,916.25"], ["Costo de pagarla", "$366,309.82"]],
      total: ["La recupera en", "31 meses"],
    },
    prueba: "5,400 resultados de 60 personas al azar",
    video: video("pension"),
  },
  {
    slug: "ventas",
    nombre: "Ventas, inventario y cotizaciones",
    corto: "Ventas e inventario",
    archivo: "Ventas, inventario y cotizaciones.xlsx",
    precio: 149,
    linea: "Capturas ventas y compras. Te dice cuánto ganaste, qué hay que pedir y quién te debe.",
    descripcion: "Plantilla de Excel para controlar ventas, inventario, ganancia y cotizaciones de un negocio, hasta 300 productos.",
    para: ["Tiendas, cafeterías y vendedores en línea", "Negocios que llevan el inventario en una libreta", "Quien vende bien pero no sabe cuánto le queda"],
    incluye: [
      "Hasta 300 productos y 1,500 movimientos",
      "Resumen por mes con ventas, costo, ganancia y margen",
      "Aviso cuando un producto se agota o hay que pedirlo",
      "Lo que te deben y lo que debes",
      "Nota de venta: escribes el folio y se llena sola, hasta 20 productos",
      "Cotización con descuento e IVA, lista para guardar en PDF",
    ],
    limites: ["No factura ni timbra; la nota de venta no es un CFDI"],
    hojas: [
      hoja("ventas", 1, "Resumen", 1700, 1347, "Resumen de ventas, costo y ganancia por mes con gráfica y los productos más vendidos"),
      hoja("ventas", 2, "Productos", 1700, 538, "Catálogo de productos con existencia y aviso de qué hay que pedir"),
      hoja("ventas", 5, "Movimientos", 1700, 539, "Captura de ventas y compras, un renglón por movimiento"),
      hoja("ventas", 6, "Nota de venta", 1700, 2213, "Nota de venta con folio, cliente, productos, IVA y total de $1,380.00"),
      hoja("ventas", 4, "Cotización", 1700, 1657, "Cotización con descuento por renglón, IVA y total"),
    ],
    ejemplo: {
      nota: "Seis meses de una cafetería inventada",
      escribes: [["Fecha", "09/01/2027"], ["Tipo", "Venta"], ["Clave", "CAF-01"], ["Cantidad", "1"]],
      calcula: [["Ventas sin IVA", "$42,000.07"], ["Costo de lo vendido", "−$25,490.05"], ["Margen", "39.3 %"]],
      total: ["Ganancia", "$16,510.02"],
    },
    prueba: "5,125 resultados de 4 negocios al azar",
    video: video("ventas"),
  },
  {
    slug: "conciliacion",
    nombre: "Conciliación bancaria",
    corto: "Conciliación",
    archivo: "Conciliacion bancaria.xlsx",
    precio: 149,
    linea: "Pegas el estado de cuenta y tu auxiliar. Cruza los importes y separa lo que falta en cada lado.",
    descripcion: "Plantilla de Excel para conciliar el banco contra tus libros, hasta 1,000 movimientos por lado y sin macros.",
    para: ["Contadores que concilian renglón por renglón", "Negocios que quieren saber qué depósito falta registrar", "Auxiliares que cierran varios bancos al mes"],
    incluye: [
      "Hasta 1,000 movimientos por lado",
      "Junta un depósito con varias facturas",
      "Tolerancia de días entre las dos fechas",
      "Lista de pendientes del banco y de los libros",
      "Avisa si faltan renglones o hay importes guardados como texto",
    ],
    limites: ["El estado de cuenta se pega a mano; no se conecta con tu banco"],
    hojas: [
      hoja("conciliacion", 1, "Conciliación", 1524, 2344, "Conciliación terminada, con los dos saldos iguales y siete pendientes por revisar"),
      hoja("conciliacion", 2, "Banco", 1700, 702, "Estado de cuenta con cada movimiento marcado como conciliado o pendiente"),
      hoja("conciliacion", 3, "Libros", 1700, 710, "Auxiliar contable con cada movimiento marcado como conciliado o pendiente"),
      hoja("conciliacion", 4, "Pendientes", 1700, 554, "Lista de movimientos que faltan en el banco y en los libros"),
    ],
    ejemplo: {
      nota: "Enero de una empresa inventada",
      escribes: [["Saldo final del banco", "$43,131.47"], ["Saldo final en libros", "$41,967.00"], ["Movimientos", "Los pegas"]],
      calcula: [["Saldo del banco ya conciliado", "$45,451.47"], ["Saldo en libros ya conciliado", "$45,451.47"], ["Pendientes por revisar", "7"]],
      total: ["Diferencia", "$0.00"],
    },
    prueba: "980 movimientos al azar, con faltantes en los dos lados",
  },
];

export const paquete = {
  slug: "dos",
  nombre: "Conciliación y finiquito juntas",
  precio: 249,
  texto: "Las dos plantillas en una sola compra. Por separado son $298.",
  de: ["conciliacion", "finiquito"],
};

export const pagina = {
  titulo: "Plantillas de Excel que hacen la cuenta por ti",
  texto: "Nómina, finiquito, pensión, inventario y bancos. Escribes tus datos en las celdas amarillas y el resultado sale solo. Sin macros y con un ejemplo lleno.",
  pasos: [
    { t: "Pagas con Mercado Pago", d: "Tarjeta, transferencia o efectivo. Los datos de tu tarjeta los recibe Mercado Pago, no yo." },
    { t: "Descargas en ese momento", d: "Al aprobarse el pago aparece el botón. Guarda esa página: sirve para bajar el archivo otra vez." },
    { t: "Abres el ejemplo y luego el tuyo", d: "Vienen dos archivos: uno lleno para ver cómo queda y otro en blanco para tus datos." },
  ],
};

export const preguntas = [
  { q: "¿Cómo recibo el archivo?", a: "Al terminar de pagar regresas a una página con el botón de descarga. Es un .zip con dos archivos de Excel: uno de ejemplo y uno en blanco. Si pagas en efectivo, la descarga se activa cuando Mercado Pago confirma el pago." },
  { q: "¿Qué versión de Excel necesito?", a: "Están hechas y probadas para Excel en computadora. No llevan macros. En Google Sheets no las he probado." },
  { q: "¿Tienen contraseña?", a: "No. Las fórmulas están protegidas para que no las borres por error y se desprotegen sin contraseña." },
  { q: "¿Pago una vez o cada mes?", a: "Una sola vez, IVA incluido. Si cambia la UMA de 2027, el archivo actualizado va sin costo." },
  { q: "¿Me das factura?", a: "Sí. Mándame por WhatsApp tu constancia de situación fiscal, el uso de CFDI y el folio que aparece en tu página de descarga." },
  { q: "¿Y si algo no me funciona?", a: "Escríbeme por WhatsApp con tu folio y dime qué pasó. Lo reviso contigo." },
  { q: "¿Presentan algo ante el SAT o el IMSS?", a: "No. Son herramientas de cálculo: no timbran, no presentan declaraciones y no sustituyen la revisión de tu contador o abogado." },
];

export const comprarHref = (slug: string) => `/plantillas/comprar?p=${slug}`;
export const pesos = (n: number) => `$${n.toLocaleString("es-MX")}`;
