export default function Footer() {
  return (
    <footer className="h-12 border-t border-slate-200 bg-white/60 px-8 flex items-center justify-between text-xs text-slate-500">
      <span>
        Prototipo de demostración — datos simulados. © {new Date().getFullYear()}{" "}
        Automaite.
      </span>
      <span className="hidden md:inline">
        No conectado a fuentes en vivo · Solo uso interno
      </span>
    </footer>
  );
}
