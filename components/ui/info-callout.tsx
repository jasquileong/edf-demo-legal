"use client";

import { useState, ReactNode } from "react";
import { ChevronDown, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface InfoCalloutProps {
  title?: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function InfoCallout({
  title = "¿Qué está pasando aquí?",
  children,
  defaultOpen = false,
}: InfoCalloutProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/60 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full px-4 py-3 flex items-center gap-2.5 text-left text-amber-900 hover:bg-amber-50 transition-colors"
      >
        <Lightbulb className="w-4 h-4 shrink-0" />
        <span className="text-sm font-medium flex-1">{title}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 text-sm text-amber-900/85 leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
