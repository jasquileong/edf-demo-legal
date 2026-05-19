"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Download,
  FileText,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/button";
import InfoCallout from "@/components/ui/info-callout";
import { useToast } from "@/components/ui/toast";

type Estado =
  | { kind: "form" }
  | { kind: "loading" }
  | { kind: "demanda"; data: DemandaData }
  | { kind: "fuera"; monto: number };

interface FormState {
  tipoCredito: string;
  monto: string;
  deudor: string;
  diasMora: string;
  rfc: string;
}

interface DemandaData extends FormState {
  fecha: string;
}

const INITIAL: FormState = {
  tipoCredito: "Crédito de nómina",
  monto: "187450",
  deudor: "Juan Pérez García",
  diasMora: "94",
  rfc: "PEGJ820315HR8",
};

export default function DemandasTab() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [estado, setEstado] = useState<Estado>({ kind: "form" });
  const toast = useToast();

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function generar() {
    const monto = Number(form.monto || 0);
    const tipo = form.tipoCredito;

    if (monto >= 300000 || tipo === "Crédito empresarial") {
      setEstado({ kind: "fuera", monto });
      return;
    }

    setEstado({ kind: "loading" });
    setTimeout(() => {
      setEstado({
        kind: "demanda",
        data: {
          ...form,
          fecha: new Date().toLocaleDateString("es-MX", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }),
        },
      });
    }, 2800);
  }

  function reset() {
    setEstado({ kind: "form" });
    setForm(INITIAL);
  }

  return (
    <div className="grid lg:grid-cols-[380px,1fr] gap-6">
      {/* Form */}
      <div className="space-y-4">
        <InfoCallout title="💡 ¿Qué está pasando aquí?" defaultOpen>
          El agente redacta automáticamente borradores de demanda cuando el
          caso cumple criterios pre-definidos (monto y tipo de crédito).
          Casos fuera de rango se turnan al equipo legal humano. Esto evita
          que un abogado júnior gaste 2-3 horas en un boilerplate procesal.
        </InfoCallout>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-semibold text-slate-900">
            Datos del caso
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Llena los campos y genera el borrador.
          </p>

          <div className="mt-5 space-y-3">
            <Field label="Tipo de crédito">
              <select
                value={form.tipoCredito}
                onChange={(e) => update("tipoCredito", e.target.value)}
                className="input"
              >
                <option>Crédito de nómina</option>
                <option>Crédito personal</option>
                <option>Crédito empresarial</option>
              </select>
            </Field>
            <Field label="Monto adeudado (MXN)">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  $
                </span>
                <input
                  type="number"
                  value={form.monto}
                  onChange={(e) => update("monto", e.target.value)}
                  className="input pl-7"
                  placeholder="187,450"
                />
              </div>
            </Field>
            <Field label="Nombre del deudor">
              <input
                value={form.deudor}
                onChange={(e) => update("deudor", e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Días de mora">
              <input
                type="number"
                value={form.diasMora}
                onChange={(e) => update("diasMora", e.target.value)}
                className="input"
              />
            </Field>
            <Field label="RFC del deudor">
              <input
                value={form.rfc}
                onChange={(e) => update("rfc", e.target.value)}
                className="input uppercase"
              />
            </Field>
          </div>

          <Button
            onClick={generar}
            disabled={estado.kind === "loading"}
            className="w-full mt-5"
            size="lg"
          >
            {estado.kind === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Redactando demanda…
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generar borrador
              </>
            )}
          </Button>
          <div className="mt-3 text-[11px] text-slate-400 text-center">
            Criterios automatización: monto &lt; $300,000 MXN y crédito de
            nómina/personal.
          </div>
        </div>
      </div>

      {/* Output */}
      <div>
        <AnimatePresence mode="wait">
          {estado.kind === "form" && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full min-h-[600px] rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 grid place-items-center text-center p-10"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 grid place-items-center mx-auto shadow-soft">
                  <FileText className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="mt-4 text-base font-medium text-slate-700">
                  El borrador aparecerá aquí
                </h3>
                <p className="text-sm text-slate-500 mt-1 max-w-sm">
                  Completa el formulario y el agente generará una demanda en
                  formato procesal en aproximadamente 3 segundos.
                </p>
              </div>
            </motion.div>
          )}

          {estado.kind === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full min-h-[600px] rounded-2xl border border-slate-200 bg-white p-8"
            >
              <div className="flex items-center gap-3 text-brand-700 mb-6">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-sm font-medium">
                  Redactando demanda con base procesal sumaria…
                </span>
              </div>
              <div className="space-y-3">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="h-3 bg-slate-100 rounded animate-pulse"
                    style={{
                      width: `${75 + ((i * 13) % 25)}%`,
                      animationDelay: `${i * 100}ms`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {estado.kind === "fuera" && (
            <motion.div
              key="fuera"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-amber-300 bg-amber-50/70 p-8"
            >
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-white grid place-items-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-amber-900">
                    Caso fuera de criterios de automatización
                  </h3>
                  <p className="text-sm text-amber-800 mt-2 leading-relaxed">
                    El monto reclamado ({" "}
                    <strong>
                      $
                      {estado.monto.toLocaleString("es-MX", {
                        minimumFractionDigits: 2,
                      })}{" "}
                      MXN
                    </strong>
                    ) o el tipo de crédito requieren intervención de abogado
                    humano. El expediente se ha turnado al equipo legal con
                    prioridad estándar.
                  </p>
                  <div className="mt-5 flex gap-3">
                    <Button
                      onClick={() => {
                        toast.push({
                          tone: "success",
                          title: "Caso turnado al equipo legal",
                          description:
                            "Asignado a Lic. Mariana Reyes. SLA: 48 hrs.",
                        });
                        reset();
                      }}
                    >
                      <Send className="w-4 h-4" />
                      Turnar al equipo legal
                    </Button>
                    <Button variant="outline" onClick={reset}>
                      <RotateCcw className="w-4 h-4" />
                      Generar otro
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {estado.kind === "demanda" && (
            <motion.div
              key="demanda"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <DemandaDocument data={estado.data} />
              <div className="flex flex-wrap gap-3 mt-5">
                <Button
                  onClick={() =>
                    toast.push({
                      tone: "success",
                      title: "Documento Word descargado",
                      description: `Demanda_${estado.data.deudor.split(" ")[0]}_${Date.now().toString().slice(-6)}.docx`,
                    })
                  }
                >
                  <Download className="w-4 h-4" />
                  Descargar Word
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.push({
                      tone: "info",
                      title: "Enviado a revisión humana",
                      description: "Asignado a Lic. Sofía Mendoza para validación.",
                    })
                  }
                >
                  <Send className="w-4 h-4" />
                  Enviar a revisión humana
                </Button>
                <Button variant="ghost" onClick={reset}>
                  <RotateCcw className="w-4 h-4" />
                  Generar otro
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .input {
          width: 100%;
          height: 40px;
          padding: 0 12px;
          border: 1px solid rgb(203 213 225);
          border-radius: 8px;
          background: white;
          font-size: 14px;
          outline: none;
          transition: border-color 150ms;
        }
        .input:focus {
          border-color: rgb(30 58 138);
          box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
        }
        select.input {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          padding-right: 32px;
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

function DemandaDocument({ data }: { data: DemandaData }) {
  const monto = Number(data.monto).toLocaleString("es-MX", {
    minimumFractionDigits: 2,
  });
  return (
    <article className="legal-doc rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
      <div className="border-b border-slate-200 px-8 py-3 bg-slate-50/50 flex items-center justify-between">
        <div className="text-[11px] uppercase tracking-[0.15em] text-slate-500">
          Borrador procesal · Vía sumaria mercantil
        </div>
        <div className="text-[11px] text-slate-400">{data.fecha}</div>
      </div>
      <div className="p-10 max-h-[640px] overflow-y-auto">
        <h1 className="text-center font-semibold text-lg tracking-wide uppercase">
          C. Juez de lo Civil en Turno
        </h1>
        <h2 className="text-center text-sm uppercase tracking-wider text-slate-500 mt-1">
          Ciudad de México · Presente
        </h2>

        <p className="mt-7 text-[15px]">
          <strong>SERVICIOS FINANCIEROS XYZ, S.A. DE C.V., SOFOM, E.N.R.</strong>
          , por conducto de su apoderado legal, ante usted con el debido
          respeto comparezco para exponer:
        </p>

        <Section title="Promovente">
          Servicios Financieros XYZ, S.A. de C.V., SOFOM, E.N.R., con domicilio
          fiscal en Av. Insurgentes Sur 1602, Col. Crédito Constructor,
          Alcaldía Benito Juárez, C.P. 03940, Ciudad de México.
        </Section>

        <Section title="Demandado">
          <strong>{data.deudor.toUpperCase()}</strong>, con RFC{" "}
          <strong>{data.rfc.toUpperCase()}</strong>, con domicilio conocido por
          esta representación, mismo que se precisará oportunamente para
          efectos de emplazamiento personal.
        </Section>

        <Section title="Vía procesal">
          Se ejercita la presente acción en la <strong>vía sumaria mercantil</strong>,
          de conformidad con los Artículos 1391, fracción VII, y 1396 del Código
          de Comercio.
        </Section>

        <Section title="Hechos">
          <ol className="list-decimal pl-6 space-y-2.5">
            <li>
              Con fecha previa al inicio del presente procedimiento, mi
              representada otorgó al demandado un{" "}
              <strong>{data.tipoCredito.toLowerCase()}</strong>, conforme al
              contrato suscrito por ambas partes y debidamente firmado.
            </li>
            <li>
              El demandado se obligó al pago puntual de las amortizaciones
              pactadas, así como al pago de intereses ordinarios y, en su
              caso, moratorios.
            </li>
            <li>
              A la fecha, el demandado adeuda a mi representada la cantidad de{" "}
              <strong>${monto} M.N.</strong> por concepto de suerte principal,
              presentando una mora acumulada de{" "}
              <strong>{data.diasMora} días naturales</strong>.
            </li>
            <li>
              Mi representada agotó las gestiones extrajudiciales de cobranza
              sin obtener respuesta favorable del demandado, motivo por el
              cual se procede por la vía judicial.
            </li>
            <li>
              Se acompañan como anexos los documentos base de la acción:
              contrato, estado de cuenta certificado y tabla de
              amortización.
            </li>
          </ol>
        </Section>

        <Section title="Prestaciones reclamadas">
          <ol className="list-[upper-alpha] pl-6 space-y-1.5">
            <li>
              El pago de la cantidad de <strong>${monto} M.N.</strong> por
              concepto de suerte principal.
            </li>
            <li>
              El pago de los intereses moratorios devengados y los que se sigan
              generando hasta la total liquidación del adeudo.
            </li>
            <li>El pago de gastos y costas que el presente juicio origine.</li>
          </ol>
        </Section>

        <Section title="Fundamentos de derecho">
          Resultan aplicables los Artículos 78, 81, 1049, 1056, 1057, 1391
          fracción VII, 1396 y demás relativos del Código de Comercio; los
          Artículos 2062, 2080, 2104, 2105 y relativos del Código Civil
          Federal de aplicación supletoria; así como los Artículos 1, 5, 87 y
          relativos de la Ley General de Títulos y Operaciones de Crédito.
        </Section>

        <Section title="Puntos petitorios">
          <ol className="list-decimal pl-6 space-y-1.5">
            <li>Tener por presentada la demanda en los términos expuestos.</li>
            <li>Admitir la demanda y mandar emplazar al demandado.</li>
            <li>
              En su oportunidad, dictar sentencia condenando al demandado al
              pago de las prestaciones reclamadas.
            </li>
            <li>Tener por designado el domicilio para oír y recibir notificaciones.</li>
          </ol>
        </Section>

        <p className="mt-8 italic text-sm text-slate-500">
          PROTESTO LO NECESARIO
        </p>
        <p className="mt-6 text-sm text-slate-500">
          ___________________________________
        </p>
        <p className="text-sm text-slate-600">
          Apoderado Legal · Servicios Financieros XYZ
        </p>

        <div className="mt-8 pt-4 border-t border-dashed border-slate-200 text-[10px] uppercase tracking-wider text-slate-400 not-italic">
          Borrador generado por IA · Requiere revisión humana antes de presentación · Simulado para demo
        </div>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium mb-1.5">
        {title}
      </h3>
      <div className="text-[15px] text-slate-800">{children}</div>
    </section>
  );
}
