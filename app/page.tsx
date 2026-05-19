import Link from "next/link";
import {
  Search,
  Scale,
  ArrowRight,
  Clock,
  TrendingUp,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const agents = [
  {
    href: "/agente-investigacion",
    name: "Agente de Investigación",
    icon: Search,
    desc: "Due Diligence consolidada de personas físicas y morales en menos de 30 segundos.",
    capabilities: [
      "Consulta paralela a Búho Legal, SAT, OFAC y PEP",
      "Análisis de redes abiertas: LinkedIn, Google, medios",
      "Reporte ejecutivo con semáforo de riesgo",
    ],
    accent: "from-brand-700 to-brand-900",
  },
  {
    href: "/agente-cobranza",
    name: "Agente de Cobranza Judicial",
    icon: Scale,
    desc: "Automatización de demandas, monitoreo de boletines y gestión de plazos procesales.",
    capabilities: [
      "Redacción automatizada de demandas para casos < $300K",
      "Monitoreo diario de boletines en 12+ juzgados",
      "Sincronización de plazos con Google Calendar",
    ],
    accent: "from-emerald-700 to-emerald-900",
  },
];

const metrics = [
  {
    label: "Reducción en tiempo de investigación",
    value: "85%",
    sub: "de 4 hrs a 35 seg",
    icon: Clock,
  },
  {
    label: "Horas ahorradas por expediente legal",
    value: "12 hrs",
    sub: "redacción + monitoreo + plazos",
    icon: TrendingUp,
  },
  {
    label: "Cobertura de boletines judiciales",
    value: "100%",
    sub: "monitoreo diario automatizado",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <div className="px-8 py-10 max-w-7xl mx-auto">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white/80 to-brand-50/60" />
        <div className="relative px-10 py-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-xs font-medium text-brand-800 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Prototipo ejecutivo · Servicios Financieros XYZ
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 max-w-3xl leading-[1.1]">
            Agentes de IA para Operaciones{" "}
            <span className="text-brand-800">Legales y de Cobranza</span>
          </h1>
          <p className="mt-5 max-w-2xl text-slate-600 text-lg leading-relaxed">
            Dos agentes especializados que reducen tiempos operativos, eliminan
            tareas repetitivas y aseguran cumplimiento procesal — todo
            orquestado por Automaite.
          </p>
        </div>
      </section>

      {/* Agentes */}
      <section className="mt-10 grid md:grid-cols-2 gap-6">
        {agents.map((agent) => {
          const Icon = agent.icon;
          return (
            <Link
              key={agent.href}
              href={agent.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 hover:border-brand-300 hover:shadow-soft transition-all"
            >
              <div
                className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${agent.accent} text-white items-center justify-center shadow-soft`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900 tracking-tight">
                {agent.name}
              </h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                {agent.desc}
              </p>
              <ul className="mt-5 space-y-2">
                {agent.capabilities.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-1.5 text-brand-800 text-sm font-medium group-hover:gap-2.5 transition-all">
                Probar agente
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          );
        })}
      </section>

      {/* Métricas */}
      <section className="mt-12">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Impacto estimado
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Proyecciones basadas en operaciones legales y de cobranza
              comparables.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <Card key={m.label} className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl font-semibold text-slate-900 tracking-tight">
                      {m.value}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">{m.label}</div>
                    <div className="text-xs text-slate-400 mt-1">{m.sub}</div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-brand-50 grid place-items-center">
                    <Icon className="w-5 h-5 text-brand-700" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-12 mb-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 text-sm text-slate-600">
          <strong className="text-slate-800">Cómo usar esta demo:</strong>{" "}
          Recorre los dos agentes en orden. Cada pantalla incluye un callout{" "}
          <span className="font-medium text-amber-700">
            “💡 ¿Qué está pasando aquí?”
          </span>{" "}
          con la traducción ejecutiva del proceso técnico.
        </div>
      </section>
    </div>
  );
}
