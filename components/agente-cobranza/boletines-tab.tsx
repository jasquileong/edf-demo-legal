"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Inbox,
  Activity,
  Calendar as CalIcon,
  X,
  Sparkles,
  Clock,
} from "lucide-react";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import InfoCallout from "@/components/ui/info-callout";
import { useToast } from "@/components/ui/toast";
import { boletines, Boletin, BoletinPriority } from "@/lib/mock-data/boletines";
import { cn } from "@/lib/cn";

const priorityTone: Record<BoletinPriority, "red" | "yellow" | "slate"> = {
  alta: "red",
  media: "yellow",
  baja: "slate",
};

const priorityLabel: Record<BoletinPriority, string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja",
};

export default function BoletinesTab() {
  const [selected, setSelected] = useState<Boletin | null>(null);
  const toast = useToast();
  const fecha = new Date().toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-5">
      <InfoCallout title="💡 ¿Qué está pasando aquí?" defaultOpen>
        El agente revisa diariamente los boletines de 12+ juzgados, cruza cada
        acuerdo contra la base de expedientes activos del cliente y prioriza
        las acciones que requieren atención inmediata. Lo que antes tomaba un
        practicante de 9 a 11 AM cada día ahora se ejecuta en segundos al
        publicarse el boletín.
      </InfoCallout>

      {/* Indicador vivo */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2.5">
          <span className="relative flex w-2.5 h-2.5">
            <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-sm font-medium text-slate-800">
            Monitoreando 47 expedientes activos en 12 juzgados
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Activity className="w-3.5 h-3.5" />
          Última sincronización: hace 4 min
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          Próxima ejecución: 18:00 hrs
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,440px] gap-5">
        {/* Inbox */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div>
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4 text-brand-700" />
                <span className="text-sm font-semibold text-slate-900">
                  Boletines del día
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5 capitalize">
                {fecha}
              </div>
            </div>
            <Badge tone="brand">{boletines.length} acuerdos</Badge>
          </div>

          <ul className="divide-y divide-slate-100">
            {boletines.map((b) => {
              const isActive = selected?.id === b.id;
              return (
                <li key={b.id}>
                  <button
                    onClick={() => setSelected(b)}
                    className={cn(
                      "w-full text-left px-5 py-4 hover:bg-slate-50 transition-colors flex items-start gap-4",
                      isActive && "bg-brand-50/60 hover:bg-brand-50/60"
                    )}
                  >
                    <div className="text-[11px] text-slate-400 w-12 shrink-0 pt-0.5 font-mono tabular-nums">
                      {b.hora}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-slate-900 truncate">
                          {b.parte}
                        </span>
                        <Badge tone={priorityTone[b.priority]}>
                          {priorityLabel[b.priority]}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-600 truncate">
                        <span className="font-medium text-slate-700">
                          {b.tipoAcuerdo}
                        </span>{" "}
                        · Exp. {b.expediente}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                        {b.juzgado} · {b.entidad}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Side panel */}
        <div className="lg:sticky lg:top-20 h-fit">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Badge tone={priorityTone[selected.priority]}>
                      Prioridad {priorityLabel[selected.priority]}
                    </Badge>
                    <h3 className="text-lg font-semibold text-slate-900 mt-2 leading-tight">
                      {selected.tipoAcuerdo}
                    </h3>
                    <div className="text-xs text-slate-500 mt-1">
                      Exp. {selected.expediente} · {selected.juzgado}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-slate-400 mb-1.5">
                    Texto del acuerdo
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selected.textoCompleto}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-brand-700 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Acciones sugeridas por la IA
                  </div>
                  <ul className="space-y-2">
                    {selected.accionesSugeridas.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() =>
                      toast.push({
                        tone: "success",
                        title: "Evento creado en Google Calendar",
                        description: selected.fechaLimite
                          ? `Vencimiento ${selected.fechaLimite} · Exp. ${selected.expediente}`
                          : `Recordatorio · Exp. ${selected.expediente}`,
                      })
                    }
                  >
                    <CalIcon className="w-4 h-4" />
                    Crear evento en Calendar
                  </Button>
                </div>
                <div className="mt-3 text-[10px] uppercase tracking-wider text-slate-400 border-t border-dashed border-slate-200 pt-2.5">
                  Simulado para demo
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-10 text-center"
              >
                <Inbox className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm text-slate-500 mt-3">
                  Selecciona un boletín para ver el acuerdo completo y las
                  acciones sugeridas.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
