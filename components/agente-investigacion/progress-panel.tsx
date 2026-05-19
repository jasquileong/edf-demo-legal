"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, FileSearch, Globe, ShieldAlert, BadgeCheck } from "lucide-react";
import { InvestigationSection } from "@/lib/mock-data/investigacion";
import { cn } from "@/lib/cn";

interface Props {
  sections: InvestigationSection[];
  onComplete: () => void;
}

const ICONS: Record<string, typeof FileSearch> = {
  buho: FileSearch,
  redes: Globe,
  listas: ShieldAlert,
  identidad: BadgeCheck,
};

export default function ProgressPanel({ sections, onComplete }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [done, setDone] = useState<number[]>([]);

  useEffect(() => {
    if (activeIdx >= sections.length) {
      onComplete();
      return;
    }
    const t = setTimeout(() => {
      setDone((prev) => [...prev, activeIdx]);
      setActiveIdx((i) => i + 1);
    }, sections[activeIdx].durationMs);
    return () => clearTimeout(t);
  }, [activeIdx, sections, onComplete]);

  const totalMs = sections.reduce((acc, s) => acc + s.durationMs, 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="text-xs uppercase tracking-[0.15em] text-brand-700 font-medium">
            Investigación en curso
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-slate-900 mt-1">
            Consultando fuentes en paralelo
          </h3>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400">Tiempo estimado</div>
          <div className="text-sm font-semibold text-slate-900">
            ~{Math.ceil(totalMs / 1000)} seg
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {sections.map((section, idx) => {
          const Icon = ICONS[section.id] ?? FileSearch;
          const isDone = done.includes(idx);
          const isActive = activeIdx === idx;
          const isPending = idx > activeIdx;

          return (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              className={cn(
                "flex items-center gap-4 p-4 rounded-xl border transition-colors",
                isDone && "bg-emerald-50/50 border-emerald-200",
                isActive && "bg-brand-50/60 border-brand-200",
                isPending && "bg-slate-50/50 border-slate-200"
              )}
            >
              <div
                className={cn(
                  "relative w-10 h-10 rounded-lg grid place-items-center shrink-0",
                  isDone && "bg-emerald-600 text-white",
                  isActive && "bg-brand-700 text-white",
                  isPending && "bg-slate-200 text-slate-500"
                )}
              >
                {isDone ? (
                  <Check className="w-5 h-5" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
                {isActive && (
                  <span className="absolute inset-0 rounded-lg ring-2 ring-brand-300/60 animate-pulse-ring pointer-events-none" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-900">
                  {section.title}
                </div>
                <div className="text-xs text-slate-500">{section.source}</div>
              </div>
              <div className="text-xs font-medium">
                {isDone && <span className="text-emerald-700">Completado</span>}
                {isActive && <span className="text-brand-700">Consultando…</span>}
                {isPending && <span className="text-slate-400">En espera</span>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
