import { Plug, Database, Clock, Rocket } from "lucide-react";

const items = [
  {
    icon: Plug,
    title: "APIs reales a integrar",
    points: [
      "Búho Legal (TSJ, SCJN, gravámenes)",
      "SAT — Lista 69-B EFOS/EDOS",
      "OFAC / ONU — Listas internacionales",
      "RENAPO — Validación de CURP",
      "LinkedIn, Google Custom Search, agregador de medios",
    ],
  },
  {
    icon: Database,
    title: "Información requerida del cliente",
    points: [
      "Política de scoring de riesgo interno",
      "Criterios de aceptación/rechazo automatizados",
      "Catálogo de campos del expediente CRM",
      "Acceso SSO (Okta / Azure AD) para auditoría",
    ],
  },
  {
    icon: Clock,
    title: "Tiempos estimados",
    points: [
      "Conectores principales: 2-3 semanas",
      "Modelo de scoring calibrado: 1 semana adicional",
      "Integración a CRM/expediente del cliente: 1-2 semanas",
      "Piloto productivo con auditoría: ~6 semanas totales",
    ],
  },
];

export default function ProductionNote() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50/80 to-white p-7">
      <div className="flex items-center gap-2 mb-5">
        <Rocket className="w-4 h-4 text-brand-700" />
        <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-700">
          Cómo funcionaría en producción
        </h3>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-md bg-brand-50 grid place-items-center">
                  <Icon className="w-4 h-4 text-brand-700" />
                </div>
                <div className="text-sm font-medium text-slate-900">{item.title}</div>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 w-1 h-1 rounded-full bg-brand-400 shrink-0" />
                    <span className="leading-snug">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
