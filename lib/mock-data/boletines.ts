export type BoletinPriority = "alta" | "media" | "baja";

export interface Boletin {
  id: string;
  juzgado: string;
  entidad: string;
  expediente: string;
  parte: string;
  tipoAcuerdo: string;
  hora: string;
  priority: BoletinPriority;
  textoCompleto: string;
  accionesSugeridas: string[];
  fechaLimite?: string;
}

export const boletines: Boletin[] = [
  {
    id: "b1",
    juzgado: "Juzgado 5to Civil",
    entidad: "Ciudad de México",
    expediente: "432/2024",
    parte: "Pérez García, Juan",
    tipoAcuerdo: "Admisión de demanda",
    hora: "08:42",
    priority: "alta",
    textoCompleto:
      "Se admite a trámite la demanda en la vía sumaria mercantil, presentada por Servicios Financieros XYZ en contra de Juan Pérez García. Se concede al demandado el término legal de 9 días hábiles para producir su contestación. Notifíquese personalmente al demandado en el domicilio señalado.",
    accionesSugeridas: [
      "Validar domicilio para emplazamiento personal",
      "Preparar pruebas documentales adicionales",
      "Programar diligencia con actuario",
    ],
    fechaLimite: "2026-05-28",
  },
  {
    id: "b2",
    juzgado: "Juzgado 3ro Distrito en Materia Civil",
    entidad: "Estado de México",
    expediente: "198/2024",
    parte: "Constructora Hermes SA de CV",
    tipoAcuerdo: "Auto de emplazamiento",
    hora: "09:15",
    priority: "alta",
    textoCompleto:
      "Se ordena el emplazamiento al demandado en el domicilio precisado en autos. Hágase saber al demandado el contenido íntegro de la demanda y sus anexos. Plazo: 15 días hábiles para contestar.",
    accionesSugeridas: [
      "Promover desahogo de prueba documental antes del 30 de mayo",
      "Solicitar copia certificada del acuerdo",
    ],
    fechaLimite: "2026-05-30",
  },
  {
    id: "b3",
    juzgado: "Juzgado 12vo Civil",
    entidad: "Ciudad de México",
    expediente: "871/2023",
    parte: "Ramírez López, María",
    tipoAcuerdo: "Sentencia definitiva",
    hora: "10:03",
    priority: "alta",
    textoCompleto:
      "Resulta procedente la acción ejercitada. Se condena a la parte demandada al pago de la suerte principal por $187,450.00 MXN, más intereses moratorios y costas. Notifíquese personalmente.",
    accionesSugeridas: [
      "Iniciar trámite de ejecución de sentencia",
      "Notificar al cliente y registrar contingencia favorable",
    ],
    fechaLimite: "2026-06-04",
  },
  {
    id: "b4",
    juzgado: "Juzgado 2do Civil",
    entidad: "Jalisco",
    expediente: "554/2024",
    parte: "Hernández Soto, Pedro",
    tipoAcuerdo: "Acuse de recibido — promoción",
    hora: "10:48",
    priority: "baja",
    textoCompleto:
      "Se tiene por recibida la promoción presentada por la parte actora. Agréguese a sus autos para los efectos legales conducentes.",
    accionesSugeridas: ["Sin acción inmediata requerida"],
  },
  {
    id: "b5",
    juzgado: "Juzgado 8vo Civil",
    entidad: "Nuevo León",
    expediente: "302/2025",
    parte: "Logística Norteña SA de CV",
    tipoAcuerdo: "Admisión de pruebas",
    hora: "11:22",
    priority: "media",
    textoCompleto:
      "Se admiten las pruebas ofrecidas por la parte actora. Señálase fecha para audiencia de desahogo el día 12 de junio de 2026, a las 11:00 horas.",
    accionesSugeridas: [
      "Confirmar asistencia de testigos",
      "Agendar audiencia en Google Calendar",
    ],
    fechaLimite: "2026-06-12",
  },
  {
    id: "b6",
    juzgado: "Juzgado 1ro Civil",
    entidad: "Ciudad de México",
    expediente: "615/2024",
    parte: "Gómez Vargas, Laura",
    tipoAcuerdo: "Requerimiento de pago",
    hora: "12:10",
    priority: "media",
    textoCompleto:
      "Requiérase a la parte demandada para que dentro del término de 5 días hábiles realice el pago de las cantidades reclamadas, apercibida que de no hacerlo se procederá a embargo precautorio.",
    accionesSugeridas: [
      "Notificar al área de cobranza extrajudicial",
      "Preparar bien para embargo en caso de impago",
    ],
    fechaLimite: "2026-05-25",
  },
  {
    id: "b7",
    juzgado: "Juzgado 4to Civil",
    entidad: "Querétaro",
    expediente: "127/2025",
    parte: "Distribuidora del Bajío SA",
    tipoAcuerdo: "Prevención",
    hora: "13:05",
    priority: "media",
    textoCompleto:
      "Se previene a la parte actora para que en término de 3 días hábiles aclare la fracción correspondiente del Artículo 1391 del Código de Comercio bajo la cual ejercita la acción, apercibida de desechamiento.",
    accionesSugeridas: ["Subsanar prevención dentro del plazo"],
    fechaLimite: "2026-05-23",
  },
  {
    id: "b8",
    juzgado: "Juzgado 7mo Civil",
    entidad: "Puebla",
    expediente: "088/2024",
    parte: "Aguilar Mendoza, Carlos",
    tipoAcuerdo: "Convenio aprobado",
    hora: "14:28",
    priority: "baja",
    textoCompleto:
      "Se aprueba el convenio celebrado entre las partes, mismo que se eleva a la categoría de cosa juzgada. Archívese el expediente como asunto totalmente concluido.",
    accionesSugeridas: ["Registrar expediente como concluido"],
  },
];
