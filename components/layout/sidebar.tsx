"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Scale, LayoutDashboard, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

const nav = [
  {
    href: "/",
    label: "Inicio",
    icon: LayoutDashboard,
    sub: "Resumen ejecutivo",
  },
  {
    href: "/agente-investigacion",
    label: "Investigación",
    icon: Search,
    sub: "Due Diligence",
  },
  {
    href: "/agente-cobranza",
    label: "Cobranza",
    icon: Scale,
    sub: "Procesos judiciales",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white flex flex-col">
      <div className="px-6 py-6 border-b border-slate-200">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-brand-800 text-white grid place-items-center font-bold text-lg shadow-soft">
            A
          </div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight text-slate-900">
              Automaite
            </div>
            <div className="text-[10px] uppercase tracking-[0.15em] text-slate-500">
              Legal AI Suite
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] uppercase tracking-[0.15em] text-slate-400">
          Agentes
        </div>
        {nav.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors",
                active
                  ? "bg-brand-50 text-brand-800"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5 mt-0.5 shrink-0",
                  active ? "text-brand-700" : "text-slate-400"
                )}
              />
              <div className="leading-tight">
                <div className="text-sm font-medium">{item.label}</div>
                <div
                  className={cn(
                    "text-xs",
                    active ? "text-brand-700/70" : "text-slate-400"
                  )}
                >
                  {item.sub}
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="rounded-lg bg-gradient-to-br from-brand-800 to-brand-950 text-white p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-brand-200" />
            <div className="text-xs font-medium uppercase tracking-wider text-brand-200">
              Modo Demo
            </div>
          </div>
          <p className="text-xs text-brand-100/90 leading-relaxed">
            Datos simulados. Todos los flujos representan respuestas
            realistas pero no provienen de fuentes en vivo.
          </p>
        </div>
      </div>
    </aside>
  );
}
