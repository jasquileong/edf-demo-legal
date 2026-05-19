"use client";

import { useState } from "react";
import { Search, User, Building2, Play } from "lucide-react";
import Button from "@/components/ui/button";
import { examples } from "@/lib/mock-data/investigacion";
import { cn } from "@/lib/cn";

interface Props {
  onStart: (subject: string, type: "fisica" | "moral") => void;
  disabled?: boolean;
}

export default function SearchForm({ onStart, disabled }: Props) {
  const [subject, setSubject] = useState("");
  const [type, setType] = useState<"fisica" | "moral">("fisica");

  function submit() {
    if (!subject.trim()) return;
    onStart(subject.trim(), type);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-slate-400 mb-2">
        <Search className="w-3.5 h-3.5" />
        Investigación · Due Diligence
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
        Investiga un sujeto en menos de 30 segundos
      </h2>
      <p className="text-sm text-slate-500 mt-1">
        Ingresa nombre completo, RFC o razón social. El agente consultará 6+
        fuentes en paralelo.
      </p>

      {/* Toggle fisica/moral */}
      <div className="mt-6 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
        {([
          { v: "fisica", label: "Persona física", Icon: User },
          { v: "moral", label: "Persona moral", Icon: Building2 },
        ] as const).map(({ v, label, Icon }) => (
          <button
            key={v}
            type="button"
            onClick={() => setType(v)}
            className={cn(
              "px-4 h-9 text-sm rounded-md flex items-center gap-2 transition-colors",
              type === v
                ? "bg-white shadow-soft text-brand-800 font-medium"
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Input + boton */}
      <div className="mt-4 flex gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            disabled={disabled}
            placeholder={
              type === "fisica"
                ? "Ej. Juan Pérez García · GODE561231GR8 · PEGJ820315HDFRRN09"
                : "Ej. Constructora Hermes SA de CV"
            }
            className="w-full h-12 pl-11 pr-4 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-slate-50"
          />
        </div>
        <Button size="lg" onClick={submit} disabled={disabled || !subject.trim()}>
          <Play className="w-4 h-4" />
          Iniciar investigación
        </Button>
      </div>

      {/* Ejemplos */}
      <div className="mt-5 flex flex-wrap gap-2">
        <span className="text-xs text-slate-400 mr-1 self-center">Probar:</span>
        {examples.map((ex) => (
          <button
            key={ex.value}
            disabled={disabled}
            onClick={() => {
              setSubject(ex.value);
              setType(ex.type);
            }}
            className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-brand-50 hover:border-brand-200 hover:text-brand-800 text-slate-600 transition-colors disabled:opacity-50"
          >
            {ex.label}
          </button>
        ))}
      </div>
    </div>
  );
}
