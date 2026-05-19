"use client";

import { motion } from "framer-motion";
import { Calendar as CalIcon, User, AlertCircle, CalendarPlus } from "lucide-react";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import InfoCallout from "@/components/ui/info-callout";
import { useToast } from "@/components/ui/toast";
import { plazos, Plazo, PlazoUrgency } from "@/lib/mock-data/plazos";
import { cn } from "@/lib/cn";

const URGENCY_DOT: Record<PlazoUrgency, string> = {
  critica: "bg-red-500",
  alta: "bg-amber-500",
  media: "bg-sky-500",
  baja: "bg-emerald-500",
};

const URGENCY_TONE: Record<PlazoUrgency, "red" | "yellow" | "blue" | "green"> = {
  critica: "red",
  alta: "yellow",
  media: "blue",
  baja: "green",
};

const URGENCY_LABEL: Record<PlazoUrgency, string> = {
  critica: "Crítica",
  alta: "Alta",
  media: "Media",
  baja: "Baja",
};

// Hoy: 2026-05-19 (mes en curso → mayo 2026)
const YEAR = 2026;
const MONTH = 4; // 0-indexed → mayo

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startDay = first.getDay(); // domingo = 0
  const daysInMonth = last.getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function PlazosTab() {
  const toast = useToast();
  const cells = buildCalendar(YEAR, MONTH);
  const monthLabel = new Date(YEAR, MONTH, 1).toLocaleDateString("es-MX", {
    month: "long",
    year: "numeric",
  });

  // map día -> plazos
  const plazosByDay: Record<number, Plazo[]> = {};
  plazos.forEach((p) => {
    const d = new Date(p.fecha);
    if (d.getFullYear() === YEAR && d.getMonth() === MONTH) {
      const day = d.getDate();
      if (!plazosByDay[day]) plazosByDay[day] = [];
      plazosByDay[day].push(p);
    }
  });

  const today = 19;

  function syncOne(p: Plazo) {
    toast.push({
      tone: "success",
      title: "Sincronizado con Google Calendar",
      description: `${p.titulo} · ${p.fecha}`,
    });
  }

  function syncAll() {
    toast.push({
      tone: "success",
      title: `${plazos.length} plazos sincronizados`,
      description: "Eventos creados en Google Calendar con recordatorios 48 hrs antes.",
    });
  }

  return (
    <div className="space-y-5">
      <InfoCallout title="💡 ¿Qué está pasando aquí?" defaultOpen>
        El agente detecta plazos procesales automáticamente desde los boletines
        y los sincroniza con el calendario del despacho. Un plazo perdido en
        México puede causar pérdida del derecho de promover — esta capa elimina
        ese riesgo y libera al abogado de tener que llevar el control manual
        en agendas físicas o Excel.
      </InfoCallout>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-slate-900 capitalize">
            {monthLabel}
          </h3>
          <p className="text-sm text-slate-500">
            {plazos.length} plazos detectados · {plazos.filter((p) => p.urgency === "critica" || p.urgency === "alta").length} requieren atención esta semana
          </p>
        </div>
        <Button onClick={syncAll}>
          <CalendarPlus className="w-4 h-4" />
          Sincronizar todos los plazos detectados ({plazos.length}) con Google
          Calendar
        </Button>
      </div>

      <div className="grid lg:grid-cols-[1.5fr,1fr] gap-5">
        {/* Calendario */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid grid-cols-7 text-[11px] uppercase tracking-wider text-slate-400 font-medium mb-2">
            {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
              <div key={d} className="px-2 py-1">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((day, i) => {
              const dayPlazos = day ? plazosByDay[day] ?? [] : [];
              const isToday = day === today;
              return (
                <div
                  key={i}
                  className={cn(
                    "min-h-[88px] rounded-lg border p-2 flex flex-col gap-1",
                    day === null && "bg-slate-50/40 border-slate-100",
                    day !== null && "bg-white border-slate-200",
                    isToday && "ring-2 ring-brand-500 border-brand-300 bg-brand-50/40"
                  )}
                >
                  {day !== null && (
                    <>
                      <div
                        className={cn(
                          "text-[11px] font-medium",
                          isToday ? "text-brand-800" : "text-slate-500"
                        )}
                      >
                        {day}
                        {isToday && (
                          <span className="ml-1 text-[9px] uppercase tracking-wider">
                            hoy
                          </span>
                        )}
                      </div>
                      <div className="space-y-1">
                        {dayPlazos.slice(0, 2).map((p) => (
                          <div
                            key={p.id}
                            title={p.titulo}
                            className={cn(
                              "text-[10px] px-1.5 py-0.5 rounded truncate leading-tight",
                              p.urgency === "critica" && "bg-red-100 text-red-800",
                              p.urgency === "alta" && "bg-amber-100 text-amber-800",
                              p.urgency === "media" && "bg-sky-100 text-sky-800",
                              p.urgency === "baja" && "bg-emerald-100 text-emerald-800"
                            )}
                          >
                            {p.titulo}
                          </div>
                        ))}
                        {dayPlazos.length > 2 && (
                          <div className="text-[10px] text-slate-400">
                            +{dayPlazos.length - 2} más
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Leyenda */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="text-slate-400 text-[11px] uppercase tracking-wider mr-1">
              Urgencia:
            </span>
            {(["critica", "alta", "media", "baja"] as PlazoUrgency[]).map((u) => (
              <span key={u} className="flex items-center gap-1.5">
                <span className={cn("w-2 h-2 rounded-full", URGENCY_DOT[u])} />
                {URGENCY_LABEL[u]}
              </span>
            ))}
          </div>
        </div>

        {/* Próximos vencimientos */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <CalIcon className="w-4 h-4 text-brand-700" />
              <span className="text-sm font-semibold text-slate-900">
                Próximos vencimientos
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Ordenados por fecha
            </div>
          </div>
          <ul className="divide-y divide-slate-100">
            {plazos.map((p, idx) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="px-5 py-4"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-1.5 w-2 h-2 rounded-full shrink-0",
                      URGENCY_DOT[p.urgency]
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-slate-900">
                        {p.titulo}
                      </span>
                      <Badge tone={URGENCY_TONE[p.urgency]}>
                        {p.diasRestantes <= 3 && (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        {p.diasRestantes} día{p.diasRestantes !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      <span className="font-medium text-slate-600">
                        {new Date(p.fecha).toLocaleDateString("es-MX", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </span>{" "}
                      · Exp. {p.expediente}
                    </div>
                    <div className="text-xs text-slate-500">{p.juzgado}</div>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <User className="w-3 h-3" />
                        {p.abogado}
                      </div>
                      <button
                        onClick={() => syncOne(p)}
                        className="text-[11px] font-medium text-brand-700 hover:text-brand-900 inline-flex items-center gap-1"
                      >
                        <CalendarPlus className="w-3 h-3" />
                        Sincronizar
                      </button>
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
