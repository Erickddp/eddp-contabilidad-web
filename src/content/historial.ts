export interface Historico {
    slug: string;
    title: string;
    subtitle: string;
    period: string;
    /** Si la demo sigue en línea, aunque el código ya esté archivado */
    demo?: string;
    summary: string;
    /** Qué lo reemplazó, si algo lo hizo */
    successor?: { title: string; url: string };
    stack: string[];
    sections: { title: string; items: string[] }[];
    gallery: { image: string; alt: string }[];
    docs: { label: string; url: string }[];
}

const DOCS = 'https://github.com/Erickddp/eddp-contabilidad-web/blob/main/docs/historial';

/** Proyectos retirados: ya no están en línea, se conserva cómo eran y cómo se construyeron. */
export const historial: Historico[] = [
    {
        slug: 'myfiscal',
        title: 'MyFiscal',
        subtitle: 'Asistente fiscal con IA y fuentes legales',
        period: 'Marzo 2026',
        summary:
            'Chat que respondía dudas fiscales mexicanas buscando primero en las leyes y ajustando la explicación al perfil de cada persona. Tuvo cuentas, planes de pago y panel de administración.',
        successor: { title: 'Timbra', url: 'https://factura.erickddp.com' },
        stack: ['Next.js 16', 'React 19', 'PostgreSQL + pgvector', 'Drizzle ORM', 'OpenAI GPT-4o', 'Redis', 'Stripe', 'Supabase'],
        sections: [
            {
                title: 'Qué hacía',
                items: [
                    'Respondía en el chat con referencias a los artículos consultados.',
                    'Guardaba el historial de conversaciones de cada usuario.',
                    'Ofrecía modo invitado, plan Pro y plan para organizaciones.',
                    'Permitía cargar leyes desde un panel de administración.',
                ],
            },
            {
                title: 'Cómo estaba construido',
                items: [
                    'Búsqueda híbrida: similitud vectorial, coincidencia de texto y referencia exacta al artículo.',
                    'Caché semántica para preguntas frecuentes y límite de uso por IP.',
                    'Suscripciones con Stripe, actualizadas por webhooks.',
                    'Acceso con Google o correo, y rutas protegidas por rol.',
                ],
            },
        ],
        gallery: [
            { image: '/images/historial/myfiscal-portada.jpg', alt: 'Portada de MyFiscal' },
            { image: '/images/historial/myfiscal-acceso.jpg', alt: 'Pantalla de acceso de MyFiscal' },
        ],
        docs: [{ label: 'Plan maestro', url: `${DOCS}/myfiscal-plan-maestro.md` }],
    },
    {
        slug: 'evoapp',
        title: 'EVOAPP',
        subtitle: 'Mi primera app contable modular',
        period: 'Diciembre 2025',
        summary:
            'Un “sistema operativo” web para juntar herramientas contables y fiscales. Cada herramienta era un módulo aislado, y todas compartían los mismos datos.',
        successor: { title: 'Timbra', url: 'https://factura.erickddp.com' },
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Node.js + Express', 'IndexedDB', 'OpenAI GPT-4o'],
        sections: [
            {
                title: 'Módulos',
                items: [
                    'Validador de CFDI en XML.',
                    'Gestor de ingresos y gastos.',
                    'Conciliación bancaria a partir de estados de cuenta en PDF.',
                    'Facturas y clientes.',
                    'Control y cálculo de impuestos.',
                    'Resumen financiero.',
                ],
            },
            {
                title: 'Cómo estaba construido',
                items: [
                    'Núcleo con navegación, tema y manejo de errores; ningún módulo importaba código de otro.',
                    'Almacén de datos único sobre IndexedDB, con migración desde los formatos anteriores.',
                    'Respaldo en Google Drive y exportación a CSV.',
                    'Servidor ligero para leer PDF y conectar con la IA.',
                ],
            },
        ],
        gallery: [{ image: '/images/historial/evoapp-panel.jpg', alt: 'Panel principal de EVOAPP' }],
        docs: [
            { label: 'Arquitectura', url: `${DOCS}/evoapp.md` },
            { label: 'Flujos de datos', url: `${DOCS}/evoapp-flujos-de-datos.md` },
        ],
    },
    {
        slug: 'cfdi-sql-lab',
        title: 'CFDI SQL LAB',
        subtitle: 'Laboratorio para aprender SQL con facturas ficticias',
        period: 'Febrero 2026',
        demo: 'https://sql.erickddp.com',
        summary:
            'App web para practicar SQL con conceptos reales de CFDI 4.0 y datos cien por ciento ficticios: consultas, métricas y navegación por tablas.',
        successor: { title: 'Timbra', url: 'https://factura.erickddp.com' },
        stack: ['Next.js', 'FastAPI', 'SQLite / PostgreSQL', 'Vercel'],
        sections: [
            {
                title: 'Qué hacía',
                items: [
                    'Ejecutaba consultas SQL en un entorno controlado.',
                    'Mostraba un tablero con métricas agregadas.',
                    'Permitía explorar comprobantes, emisores, receptores, conceptos y pagos.',
                    'Ofrecía una API REST documentada.',
                ],
            },
        ],
        gallery: [{ image: '/images/proyectos/sql.jpg', alt: 'CFDI SQL LAB' }],
        docs: [{ label: 'Código y manual', url: 'https://github.com/Erickddp/cfdi-sql-lab' }],
    },
    {
        slug: 'analizador-cfdi',
        title: 'Analizador CFDI',
        subtitle: 'Análisis masivo de XML en el escritorio',
        period: 'Enero 2026',
        demo: 'https://axml.erickddp.com',
        summary:
            'Aplicación de Windows que cargaba, clasificaba y analizaba CFDI 3.3 y 4.0 de forma masiva, sin conexión a internet.',
        successor: { title: 'Timbra', url: 'https://factura.erickddp.com' },
        stack: ['Python 3.11', 'PySide6', 'Excel', 'PDF'],
        sections: [
            {
                title: 'Qué hacía',
                items: [
                    'Cargaba archivos o carpetas completas en segundo plano.',
                    'Separaba ingresos y egresos, y detectaba XML duplicados o inválidos.',
                    'Mostraba indicadores y gráficas por mes, cliente y proveedor.',
                    'Exportaba a Excel y a un reporte en PDF.',
                ],
            },
        ],
        gallery: [{ image: '/images/proyectos/xmlview.jpg', alt: 'Analizador CFDI' }],
        docs: [{ label: 'Código y manual', url: 'https://github.com/Erickddp/analizador-cfdi-python' }],
    },
    {
        slug: 'descarga-xml',
        title: 'Descarga XML EDDP',
        subtitle: 'El antecedente de escritorio de Timbra',
        period: 'Octubre 2026',
        summary:
            'Programa para Windows que descargaba los CFDI del SAT con e.firma para varios RFC y pasaba todos sus datos a tabla, Excel, SQL y PDF.',
        successor: { title: 'Timbra', url: 'https://factura.erickddp.com' },
        stack: ['Python', 'Servicio de descarga masiva del SAT', 'Excel', 'SQL', 'PDF'],
        sections: [
            {
                title: 'Qué hacía',
                items: [
                    'Descarga masiva por RFC, periodo y tipo, con reintentos y sin repetir solicitudes.',
                    'Relacionaba facturas, complementos de pago y notas de crédito.',
                    'Exportaba 73 columnas a Excel, o 65 en el formato EDDP.',
                    'Respaldaba y restauraba la configuración entre computadoras.',
                ],
            },
        ],
        gallery: [{ image: '/images/historial/descarga-xml.jpg', alt: 'Logotipo de Descarga XML EDDP' }],
        docs: [{ label: 'Manual', url: `${DOCS}/descarga-xml.md` }],
    },
    {
        slug: 'evorix',
        title: 'EVORIX',
        subtitle: 'La marca y las herramientas con las que empecé',
        period: 'Septiembre 2025 – enero 2026',
        summary:
            'Primera identidad de mis proyectos: un sitio propio y varias herramientas pequeñas de contabilidad, redes y aprendizaje. Hoy todo vive bajo EDDP.',
        successor: { title: 'erickddp.com', url: 'https://erickddp.com' },
        stack: ['HTML, CSS y JavaScript', 'React', 'TypeScript', 'Node.js + Fastify', 'Nmap'],
        sections: [
            {
                title: 'Herramientas',
                items: [
                    'EVOSEC: escaneo y diagnóstico de redes locales propias.',
                    'EVO-RIX: mascota educativa que crece al responder preguntas.',
                    'Generador de códigos QR.',
                    'Visor de XML y analizador de documentos.',
                ],
            },
        ],
        gallery: [
            { image: '/images/historial/evosec.jpg', alt: 'Panel de EVOSEC' },
            { image: '/images/historial/evo-rix.jpg', alt: 'Mascota educativa EVO-RIX' },
            { image: '/images/historial/evo-qr.jpg', alt: 'Generador de QR de EVORIX' },
        ],
        docs: [{ label: 'Documentación del sitio', url: `${DOCS}/evorix.md` }],
    },
];
