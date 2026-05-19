"use client";

import { useState } from "react";
import { Scale } from "lucide-react";
import Tabs, { CobranzaTab } from "@/components/agente-cobranza/tabs";
import DemandasTab from "@/components/agente-cobranza/demandas-tab";
import BoletinesTab from "@/components/agente-cobranza/boletines-tab";
import PlazosTab from "@/components/agente-cobranza/plazos-tab";
import ProductionNote from "@/components/agente-cobranza/production-note";

export default function AgenteCobranzaPage() {
  const [tab, setTab] = useState<CobranzaTab>("demandas");

  return (
    <div className="px-8 py-10 max-w-7xl mx-auto">
      <div className="flex items-start justify-between gap-6 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-brand-700 font-medium mb-2">
            <Scale className="w-3.5 h-3.5" />
            Agente 2
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Cobranza Judicial
          </h1>
          <p className="text-slate-600 mt-2 max-w-2xl">
            Automatización end-to-end del ciclo de cobranza judicial:
            redacción de demandas, vigilancia diaria de boletines y control
            estricto de plazos procesales.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden mb-8">
        <Tabs active={tab} onChange={setTab} />
        <div className="p-6 md:p-8">
          {tab === "demandas" && <DemandasTab />}
          {tab === "boletines" && <BoletinesTab />}
          {tab === "plazos" && <PlazosTab />}
        </div>
      </div>

      <ProductionNote />
    </div>
  );
}
