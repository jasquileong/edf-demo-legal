import { ShieldCheck, ShieldAlert, AlertOctagon } from "lucide-react";
import { RiskLevel } from "@/lib/mock-data/investigacion";
import { cn } from "@/lib/cn";

interface Props {
  level: RiskLevel;
  summary: string;
  subject: string;
  identifier: string;
}

const CONFIG: Record<
  RiskLevel,
  { label: string; bg: string; border: string; iconBg: string; text: string; icon: typeof ShieldCheck }
> = {
  verde: {
    label: "Riesgo bajo",
    bg: "bg-emerald-50/70",
    border: "border-emerald-200",
    iconBg: "bg-emerald-600",
    text: "text-emerald-900",
    icon: ShieldCheck,
  },
  amarillo: {
    label: "Riesgo medio",
    bg: "bg-amber-50/70",
    border: "border-amber-200",
    iconBg: "bg-amber-500",
    text: "text-amber-900",
    icon: ShieldAlert,
  },
  rojo: {
    label: "Riesgo alto",
    bg: "bg-red-50/70",
    border: "border-red-200",
    iconBg: "bg-red-600",
    text: "text-red-900",
    icon: AlertOctagon,
  },
};

export default function RiskSummary({ level, summary, subject, identifier }: Props) {
  const cfg = CONFIG[level];
  const Icon = cfg.icon;

  return (
    <div className={cn("rounded-2xl border p-6 md:p-8", cfg.bg, cfg.border)}>
      <div className="flex items-start gap-5">
        <div
          className={cn(
            "w-14 h-14 rounded-xl grid place-items-center text-white shrink-0 shadow-soft",
            cfg.iconBg
          )}
        >
          <Icon className="w-7 h-7" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-3">
            <h3 className={cn("text-2xl font-semibold tracking-tight", cfg.text)}>
              {cfg.label}
            </h3>
            <span className="text-xs uppercase tracking-[0.15em] text-slate-500">
              Reporte de Due Diligence
            </span>
          </div>
          <div className="mt-1 text-sm text-slate-600">
            <span className="font-medium text-slate-800">{subject}</span>
            <span className="mx-2 text-slate-300">·</span>
            <span>{identifier}</span>
          </div>
          <p className={cn("mt-4 text-sm leading-relaxed", cfg.text)}>
            {summary}
          </p>
        </div>
      </div>
    </div>
  );
}
