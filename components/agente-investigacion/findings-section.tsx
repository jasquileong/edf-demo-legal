"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  FileSearch,
  Globe,
  ShieldAlert,
  BadgeCheck,
} from "lucide-react";
import { InvestigationSection, Finding } from "@/lib/mock-data/investigacion";
import { cn } from "@/lib/cn";

const ICONS: Record<string, typeof FileSearch> = {
  buho: FileSearch,
  redes: Globe,
  listas: ShieldAlert,
  identidad: BadgeCheck,
};

function severityIcon(severity: Finding["severity"]) {
  switch (severity) {
    case "ok":
      return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />;
    case "warn":
      return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />;
    case "alert":
      return <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />;
    case "info":
      return <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />;
  }
}

interface Props {
  section: InvestigationSection;
  index: number;
  defaultOpen?: boolean;
}

export default function FindingsSection({ section, index, defaultOpen }: Props) {
  const [open, setOpen] = useState(defaultOpen ?? index === 0);
  const Icon = ICONS[section.id] ?? FileSearch;

  const alertCount = section.findings.filter((f) => f.severity === "alert").length;
  const warnCount = section.findings.filter((f) => f.severity === "warn").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 + 0.1 }}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full px-5 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors text-left"
      >
        <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 grid place-items-center shrink-0">
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-slate-900">
            {section.title}
          </div>
          <div className="text-xs text-slate-500">{section.source}</div>
        </div>
        <div className="flex items-center gap-2">
          {alertCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-red-50 text-red-700 border border-red-200 font-medium">
              {alertCount} crítico{alertCount > 1 ? "s" : ""}
            </span>
          )}
          {warnCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 font-medium">
              {warnCount} alerta{warnCount > 1 ? "s" : ""}
            </span>
          )}
          {alertCount === 0 && warnCount === 0 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
              Sin observaciones
            </span>
          )}
          <ChevronDown
            className={cn(
              "w-4 h-4 text-slate-400 transition-transform",
              open && "rotate-180"
            )}
          />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-100"
          >
            <ul className="p-5 space-y-2.5">
              {section.findings.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  {severityIcon(f.severity)}
                  <span className="leading-relaxed">{f.text}</span>
                </motion.li>
              ))}
              <li className="pt-2 mt-2 border-t border-dashed border-slate-200 text-[10px] uppercase tracking-wider text-slate-400">
                Simulado para demo
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
