// Textos legales, tal como estaban en erickddp.com. `html` es contenido propio, no de terceros.
export type SeccionLegal = { titulo: string; html: string };

export const aviso: SeccionLegal[] = [
  {
    "titulo": "1. Identidad y Domicilio",
    "html": "<p><strong>ErickDDP</strong> (Erick Domínguez Del Prado), titular del sitio web <strong>erickddp.com</strong> y <strong>services.erickddp.com</strong>, con domicilio en la <strong>Ciudad de México (CDMX)</strong>, es el responsable del uso y protección de sus datos personales, operando bajo principios de licitud, consentimiento, información, calidad, finalidad, lealtad, proporcionalidad y responsabilidad.</p>"
  },
  {
    "titulo": "2. Finalidad del Tratamiento de Datos",
    "html": "<p>Los datos personales que recabamos de usted serán utilizados estricta y exclusivamente para las siguientes finalidades necesarias para el servicio solicitado:</p> <ul> <li>Proveer servicios de asesoría fiscal y contabilidad corporativa.</li> <li>Gestión de obligaciones fiscales ante el SAT y presentación de declaraciones.</li> <li>Diseño, desarrollo y configuración de sistemas para digitalización de negocios.</li> <li>Automatización de procesos operativos mediante Inteligencia Artificial.</li> <li>Contacto, seguimiento y envío de propuestas de servicios solicitadas.</li> </ul>"
  },
  {
    "titulo": "3. Ética y Secreto Profesional",
    "html": "<p>Como <strong>Contador Público titular</strong>, mantengo un <strong>compromiso ético inquebrantable</strong> con la confidencialidad de la información financiera y patrimonial de mis clientes. El secreto profesional prevalece sobre cualquier proceso de automatización o digitalización. Su información sensible nunca será compartida, vendida ni divulgada a terceros no autorizados.</p>"
  },
  {
    "titulo": "4. Integridad de Datos e Infraestructura",
    "html": "<p>Los archivos fiscales, contables y financieros (como XML, PDF, comprobantes, estados financieros y declaraciones) se procesan bajo <strong>estrictos protocolos de cifrado y seguridad sistémica</strong>. Los sistemas diseñados y utilizados para el procesamiento de esta información operan con estándares de la industria para garantizar que su integridad y confidencialidad no se vean comprometidas.</p>"
  },
  {
    "titulo": "5. Seguridad en el uso de Inteligencia Artificial",
    "html": "<p>En el marco de la prestación de servicios que involucran la automatización con IA, ErickDDP garantiza de forma categórica que:</p> <ul> <li><strong>Garantía de No-Entrenamiento:</strong> Los datos personales, financieros, contables o fiscales del cliente <strong>NO se utilizan para alimentar ni entrenar modelos de lenguaje públicos</strong> (tales como los de OpenAI, Google, Anthropic, u otros) sin su previo consentimiento y sin pasar por un riguroso proceso de anonimización.</li> <li>Cualquier procesamiento de automatización mediante IA se realiza a través de APIs configuradas explícitamente con políticas de <em>cero retención de datos corporativos (zero data retention / no training)</em>.</li> <li>La información estratégica de su empresa y sus estados financieros no pasarán a formar parte del conocimiento colectivo de ninguna inteligencia artificial de terceros.</li> </ul>"
  },
  {
    "titulo": "6. Derechos ARCO",
    "html": "<p>Usted tiene, en todo momento, el derecho de <strong>Acceder, Rectificar, Cancelar u Oponerse</strong> (Derechos ARCO) al tratamiento que le damos a sus datos personales. Para ejercer estos derechos, o para revocar el consentimiento que nos ha otorgado, deberá enviar una solicitud directamente al correo electrónico:</p> <p> <a href=\"mailto:cperickd@gmail.com\">📧 cperickd@gmail.com</a> </p> <p>Su solicitud deberá contener su nombre completo, documento que acredite su identidad y la descripción clara y precisa de los datos personales respecto de los que busca ejercer alguno de los derechos antes mencionados. Sus solicitudes son atendidas personalmente, sin bots ni intermediarios.</p>"
  }
];

export const terminos: SeccionLegal[] = [
  {
    "titulo": "Términos de Servicio",
    "html": "<p>Los presentes lineamientos regulan la relación profesional en la prestación de servicios contables, fiscales y tecnológicos:</p> <ul> <li><strong>Alcance de Servicios:</strong> Los servicios se limitan a la asesoría fiscal, contabilidad corporativa y soluciones de automatización descritas en la propuesta de cada cliente.</li> <li><strong>Limitación de Responsabilidad Fiscal:</strong> El cliente es el máximo responsable de la procedencia, veracidad y legalidad de los comprobantes y operaciones que envía para su procesamiento contable. Nuestra responsabilidad recae en la correcta interpretación, registro y presentación basada exclusivamente en la información provista.</li> <li><strong>Tiempos de Respuesta:</strong> El periodo estándar de respuesta a consultas, requerimientos o solicitudes de asesoría será no mayor a 24 horas hábiles. Para contingencias fiscales o fallas en sistemas automatizados críticos, se brindará atención prioritaria.</li> <li><strong>Compromisos y Entregables:</strong> Las fechas de presentación de declaraciones (SAT) y entrega de estados financieros mensuales están condicionadas a que el cliente provea la documentación necesaria dentro de los primeros 5 días naturales de cada mes.</li> </ul>"
  },
  {
    "titulo": "Protocolo de Ética en Datos e Inteligencia Artificial",
    "html": "<p>Implementamos soluciones de IA robustas sin comprometer la seguridad de su información operativa:</p> <ul> <li><strong>Garantía de \"No-Training\" (Cero Entrenamiento):</strong> Aseguramos contractualmente que sus bases de datos, cifras fiscales y datos sensibles <strong>no alimentan redes neuronales públicas</strong> (como ChatGPT abierto) ni ningún otro modelo para su mejora.</li> <li><strong>Uso Exclusivo de APIs Seguras:</strong> Todos nuestros flujos que utilizan IA se realizan mediante conexiones cifradas empresariales (Enterprise APIs) que cuentan con cláusulas de <em>cero retención</em> de datos de clientes después del procesamiento.</li> <li><strong>Propósito Estricto:</strong> La Inteligencia Artificial se utiliza exclusivamente para optimizar procesos como clasificación de transacciones, análisis estadístico anónimo y creación de flujos de automatización entre plataformas, siempre bajo supervisión humana profesional.</li> </ul>"
  },
  {
    "titulo": "Gestión de Bases de Datos y Secreto Profesional",
    "html": "<p>Nuestro modelo operativo unifica el rigor de la Contaduría Pública con arquitecturas tecnológicas modernas:</p> <ul> <li><strong>Vínculo Jurídico y Ético:</strong> Como Contador Público Titulado, el secreto profesional ampara todos los niveles del tratamiento de datos. Esta garantía se extiende a las bases de datos automatizadas y almacenes en la nube que gestionamos para nuestros clientes.</li> <li><strong>Resguardo en la Nube:</strong> Toda información y expediente electrónico son almacenados en servidores seguros, aplicando los mismos principios de inalterabilidad y confidencialidad exigidos por las normas contables y leyes fiscales.</li> <li><strong>Acceso Restringido:</strong> Solo usted como cliente y el profesional a cargo tienen acceso de lectura o escritura a los recursos financieros y contables digitalizados.</li> </ul>"
  }
];
