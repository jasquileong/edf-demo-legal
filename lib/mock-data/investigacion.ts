export type RiskLevel = "verde" | "amarillo" | "rojo";

export interface Finding {
  text: string;
  severity: "ok" | "warn" | "alert" | "info";
}

export interface InvestigationSection {
  id: string;
  title: string;
  source: string;
  durationMs: number;
  findings: Finding[];
}

export interface InvestigationResult {
  subject: string;
  identifier: string;
  type: "fisica" | "moral";
  risk: RiskLevel;
  riskSummary: string;
  sections: InvestigationSection[];
}

const baseSections = (variant: "low" | "mid" | "high"): InvestigationSection[] => [
  {
    id: "buho",
    title: "Fuentes Oficiales (Búho Legal)",
    source: "Búho Legal · TSJ · SCJN",
    durationMs: 2000,
    findings:
      variant === "high"
        ? [
            { text: "3 demandas mercantiles activas en Juzgados Civiles de la CDMX y EdoMex.", severity: "alert" },
            { text: "Embargo precautorio vigente sobre bien inmueble en Cuajimalpa (Folio 84321/2024).", severity: "alert" },
            { text: "2 sentencias condenatorias por incumplimiento contractual (2022, 2023).", severity: "warn" },
          ]
        : variant === "mid"
        ? [
            { text: "1 demanda mercantil activa en Juzgado 5to Civil CDMX (Exp. 432/2024).", severity: "warn" },
            { text: "Sin embargos ni gravámenes registrados en RPP.", severity: "ok" },
            { text: "Histórico limpio en boletines judiciales últimos 24 meses.", severity: "ok" },
          ]
        : [
            { text: "Sin antecedentes judiciales activos.", severity: "ok" },
            { text: "Sin embargos ni gravámenes vigentes.", severity: "ok" },
            { text: "Sin presencia en boletines judiciales en los últimos 36 meses.", severity: "ok" },
          ],
  },
  {
    id: "redes",
    title: "Redes Abiertas y Medios",
    source: "Google · LinkedIn · Medios nacionales",
    durationMs: 3000,
    findings:
      variant === "high"
        ? [
            { text: "Mención en nota de El Universal (mar/2024) por presunto fraude empresarial.", severity: "alert" },
            { text: "Perfil de LinkedIn eliminado recientemente (último cache: ene/2024).", severity: "warn" },
            { text: "Reportajes negativos en 2 medios financieros nacionales.", severity: "alert" },
          ]
        : variant === "mid"
        ? [
            { text: "Perfil LinkedIn coincide: Director Comercial en Constructora Hermes SA de CV.", severity: "ok" },
            { text: "Mención positiva en reportaje sobre infraestructura (El Financiero, 2023).", severity: "info" },
            { text: "Sin menciones negativas en medios nacionales.", severity: "ok" },
          ]
        : [
            { text: "Perfil LinkedIn verificado · 8 años en posición ejecutiva.", severity: "ok" },
            { text: "Sin menciones en medios (cobertura limpia).", severity: "ok" },
            { text: "Presencia digital coherente con identidad declarada.", severity: "ok" },
          ],
  },
  {
    id: "listas",
    title: "Listas Negras",
    source: "SAT 69-B · OFAC · PEP",
    durationMs: 2000,
    findings:
      variant === "high"
        ? [
            { text: "RFC localizado en lista 69-B del SAT como EFOS presunto (publicación oct/2023).", severity: "alert" },
            { text: "Sin coincidencias en lista OFAC.", severity: "ok" },
            { text: "No identificado como PEP.", severity: "ok" },
          ]
        : variant === "mid"
        ? [
            { text: "No aparece en lista 69-B del SAT.", severity: "ok" },
            { text: "Sin coincidencias en lista OFAC.", severity: "ok" },
            { text: "No identificado como Persona Políticamente Expuesta.", severity: "ok" },
          ]
        : [
            { text: "No aparece en lista 69-B del SAT.", severity: "ok" },
            { text: "Sin coincidencias en OFAC ni listas internacionales.", severity: "ok" },
            { text: "No identificado como PEP.", severity: "ok" },
          ],
  },
  {
    id: "identidad",
    title: "Validación de Identidad",
    source: "RENAPO · SAT · Verificador interno",
    durationMs: 1000,
    findings:
      variant === "high"
        ? [
            { text: "RFC con estructura válida pero domicilio fiscal en zona de alto riesgo.", severity: "warn" },
            { text: "4 homónimos detectados — validación parcial por CURP.", severity: "warn" },
          ]
        : variant === "mid"
        ? [
            { text: "RFC y CURP coinciden con identidad declarada.", severity: "ok" },
            { text: "2 homónimos detectados — validación exitosa por CURP.", severity: "ok" },
            { text: "Domicilio fiscal coherente (CDMX, alcaldía Benito Juárez).", severity: "ok" },
          ]
        : [
            { text: "Identidad confirmada con coincidencia perfecta.", severity: "ok" },
            { text: "Sin homónimos en base nacional.", severity: "ok" },
            { text: "Domicilio fiscal verificado.", severity: "ok" },
          ],
  },
];

export const examples = [
  { label: "Probar con: Juan Pérez García", value: "Juan Pérez García", type: "fisica" as const },
  { label: "Probar con RFC: GODE561231GR8", value: "GODE561231GR8", type: "fisica" as const },
  {
    label: "Probar con: Constructora Hermes SA de CV",
    value: "Constructora Hermes SA de CV",
    type: "moral" as const,
  },
];

export function buildInvestigationResult(
  subject: string,
  type: "fisica" | "moral"
): InvestigationResult {
  // Pequeña heurística determinista para que distintos inputs den distintos semáforos
  const normalized = subject.toLowerCase().trim();
  let variant: "low" | "mid" | "high" = "mid";
  let risk: RiskLevel = "amarillo";
  let summary =
    "Existen hallazgos relevantes que requieren revisión, pero el perfil no muestra señales críticas.";

  if (normalized.includes("hermes") || normalized.includes("constructora")) {
    variant = "high";
    risk = "rojo";
    summary =
      "Hallazgos críticos: litigios activos, embargo vigente y presencia en lista 69-B del SAT. No se recomienda operar sin revisión legal exhaustiva.";
  } else if (normalized.includes("god") || normalized.includes("gode")) {
    variant = "low";
    risk = "verde";
    summary =
      "Perfil limpio. Sin antecedentes judiciales, sin presencia en listas restringidas y validación de identidad sin observaciones.";
  } else if (normalized.includes("juan") || normalized.includes("pérez") || normalized.includes("perez")) {
    variant = "mid";
    risk = "amarillo";
    summary =
      "Hallazgo de demanda mercantil activa con monto bajo. Sin presencia en listas restringidas. Operar con cobertura legal estándar.";
  }

  const identifier =
    type === "fisica"
      ? subject.includes(" ")
        ? "CURP: PEGJ820315HDFRRN09"
        : `RFC: ${subject.toUpperCase().slice(0, 13)}`
      : "RFC: CHE240115AB9";

  return {
    subject,
    identifier,
    type,
    risk,
    riskSummary: summary,
    sections: baseSections(variant),
  };
}
