import { Building2 } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-30">
      <div className="h-full px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 uppercase tracking-[0.18em]">
            Cliente
          </span>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200">
            <Building2 className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">
              Servicios Financieros XYZ
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
            <span className="live-dot w-2 h-2 rounded-full bg-emerald-500 text-emerald-500" />
            Sistema operativo · v0.1 demo
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-700 to-brand-900 text-white grid place-items-center text-sm font-semibold">
            CEO
          </div>
        </div>
      </div>
    </header>
  );
}
