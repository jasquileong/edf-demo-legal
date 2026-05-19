"use client";

import { FileText, Inbox, CalendarDays } from "lucide-react";
import { cn } from "@/lib/cn";

export type CobranzaTab = "demandas" | "boletines" | "plazos";

const TABS: { id: CobranzaTab; label: string; icon: typeof FileText; sub: string }[] = [
  { id: "demandas", label: "Automatización de Demandas", icon: FileText, sub: "Borradores procesales" },
  { id: "boletines", label: "Monitoreo de Boletines", icon: Inbox, sub: "Notificaciones en tiempo real" },
  { id: "plazos", label: "Gestión de Plazos", icon: CalendarDays, sub: "Calendario y vencimientos" },
];

interface Props {
  active: CobranzaTab;
  onChange: (tab: CobranzaTab) => void;
}

export default function Tabs({ active, onChange }: Props) {
  return (
    <div className="border-b border-slate-200">
      <nav className="flex gap-1">
        {TABS.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className={cn(
                "relative px-5 py-4 flex items-center gap-3 text-sm transition-colors group",
                isActive
                  ? "text-brand-800"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4",
                  isActive ? "text-brand-700" : "text-slate-400"
                )}
              />
              <div className="text-left leading-tight">
                <div className="font-medium">{t.label}</div>
                <div
                  className={cn(
                    "text-[11px]",
                    isActive ? "text-brand-700/70" : "text-slate-400"
                  )}
                >
                  {t.sub}
                </div>
              </div>
              {isActive && (
                <span className="absolute left-3 right-3 -bottom-px h-0.5 bg-brand-700 rounded-full" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
