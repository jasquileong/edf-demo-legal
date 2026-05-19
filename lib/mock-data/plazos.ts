export type PlazoUrgency = "critica" | "alta" | "media" | "baja";

export interface Plazo {
  id: string;
  fecha: string; // YYYY-MM-DD
  titulo: string;
  expediente: string;
  juzgado: string;
  abogado: string;
  diasRestantes: number;
  urgency: PlazoUrgency;
}

// Hoy se asume 2026-05-19 (ver contexto del demo)
export const plazos: Plazo[] = [
  {
    id: "p1",
    fecha: "2026-05-23",
    titulo: "Subsanar prevención",
    expediente: "127/2025",
    juzgado: "Juzgado 4to Civil · Querétaro",
    abogado: "Lic. Sofía Mendoza",
    diasRestantes: 4,
    urgency: "critica",
  },
  {
    id: "p2",
    fecha: "2026-05-25",
    titulo: "Atender requerimiento de pago",
    expediente: "615/2024",
    juzgado: "Juzgado 1ro Civil · CDMX",
    abogado: "Lic. Daniel Ortega",
    diasRestantes: 6,
    urgency: "alta",
  },
  {
    id: "p3",
    fecha: "2026-05-27",
    titulo: "Contestación de demanda",
    expediente: "432/2025",
    juzgado: "Juzgado 5to Civil · CDMX",
    abogado: "Lic. Sofía Mendoza",
    diasRestantes: 8,
    urgency: "alta",
  },
  {
    id: "p4",
    fecha: "2026-05-29",
    titulo: "Ofrecimiento de pruebas",
    expediente: "198/2024",
    juzgado: "Juzgado 3ro Distrito · EdoMex",
    abogado: "Lic. Raúl Cortés",
    diasRestantes: 10,
    urgency: "media",
  },
  {
    id: "p5",
    fecha: "2026-06-02",
    titulo: "Audiencia conciliatoria",
    expediente: "554/2024",
    juzgado: "Juzgado 2do Civil · Jalisco",
    abogado: "Lic. Daniel Ortega",
    diasRestantes: 14,
    urgency: "media",
  },
  {
    id: "p6",
    fecha: "2026-06-04",
    titulo: "Inicio de ejecución de sentencia",
    expediente: "871/2023",
    juzgado: "Juzgado 12vo Civil · CDMX",
    abogado: "Lic. Mariana Reyes",
    diasRestantes: 16,
    urgency: "media",
  },
  {
    id: "p7",
    fecha: "2026-06-12",
    titulo: "Audiencia de desahogo de pruebas",
    expediente: "302/2025",
    juzgado: "Juzgado 8vo Civil · Nuevo León",
    abogado: "Lic. Raúl Cortés",
    diasRestantes: 24,
    urgency: "baja",
  },
  {
    id: "p8",
    fecha: "2026-06-15",
    titulo: "Promover alegatos",
    expediente: "088/2024",
    juzgado: "Juzgado 7mo Civil · Puebla",
    abogado: "Lic. Mariana Reyes",
    diasRestantes: 27,
    urgency: "baja",
  },
];
