"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, RotateCcw, Search } from "lucide-react";
import SearchForm from "@/components/agente-investigacion/search-form";
import ProgressPanel from "@/components/agente-investigacion/progress-panel";
import RiskSummary from "@/components/agente-investigacion/risk-summary";
import FindingsSection from "@/components/agente-investigacion/findings-section";
import ProductionNote from "@/components/agente-investigacion/production-note";
import InfoCallout from "@/components/ui/info-callout";
import Button from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import {
  buildInvestigationResult,
  InvestigationResult,
} from "@/lib/mock-data/investigacion";

type Stage = "idle" | "running" | "done";

export default function AgenteInvestigacionPage() {
  const [stage, setStage] = useState<Stage>("idle");
  const [result, setResult] = useState<InvestigationResult | null>(null);
  const toast = useToast();

  const handleStart = useCallback((subject: string, type: "fisica" | "moral") => {
    const r = buildInvestigationResult(subject, type);
    setResult(r);
    setStage("running");
  }, []);

  const handleComplete = useCallback(() => {
    setStage("done");
  }, []);

  const reset = () => {
    setStage("idle");
    setResult(null);
  };

  return (
    <div className="px-8 py-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-brand-700 font-medium mb-2">
            <Search className="w-3.5 h-3.5" />
            Agente 1
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Investigación · Due Diligence
          </h1>
          <p className="text-slate-600 mt-2 max-w-2xl">
            Consolidación automatizada de información pública y restringida
            sobre personas físicas o morales para decisiones de crédito,
            onboarding o cobranza.
          </p>
        </div>
      </div>

      <div className="mb-6">
        <InfoCallout title="💡 ¿Qué está pasando aquí?" defaultOpen>
          En lugar de que un analista pase 3 a 4 horas consultando manualmente
          6 fuentes distintas (Búho Legal, SAT, OFAC, LinkedIn, medios y
          RENAPO), el agente las consulta en paralelo en menos de 30
          segundos, normaliza los resultados, los pondera con un modelo de
          riesgo y entrega un reporte ejecutivo accionable.
        </InfoCallout>
      </div>

      {/* Form */}
      <SearchForm onStart={handleStart} disabled={stage === "running"} />

      {/* Progress / Result */}
      <AnimatePresence mode="wait">
        {stage === "running" && result && (
          <motion.div
            key="running"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-8"
          >
            <ProgressPanel
              sections={result.sections}
              onComplete={handleComplete}
            />
          </motion.div>
        )}

        {stage === "done" && result && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-8 space-y-6"
          >
            <RiskSummary
              level={result.risk}
              summary={result.riskSummary}
              subject={result.subject}
              identifier={result.identifier}
            />

            <div className="space-y-3">
              {result.sections.map((s, i) => (
                <FindingsSection key={s.id} section={s} index={i} />
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                onClick={() =>
                  toast.push({
                    tone: "success",
                    title: "Reporte PDF generado",
                    description: `Reporte_DD_${result.subject.slice(0, 20)}.pdf descargado.`,
                  })
                }
              >
                <Download className="w-4 h-4" />
                Descargar reporte PDF
              </Button>
              <Button variant="outline" onClick={reset}>
                <RotateCcw className="w-4 h-4" />
                Generar nueva investigación
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Producción */}
      <div className="mt-12">
        <ProductionNote />
      </div>
    </div>
  );
}
