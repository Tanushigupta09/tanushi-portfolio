export function MonoNav() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/10">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10 py-3 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <span className="text-green-400">●</span>
          <span className="text-white/80">tanushi@uixlabs</span>
          <span className="text-white/40">:~$</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-white/60">
          <a href="#work" className="hover:text-white transition-colors">cd work/</a>
          <a href="#experience" className="hover:text-white transition-colors">cd experience/</a>
          <a href="#stack" className="hover:text-white transition-colors">cd stack/</a>
          <a href="#contact" className="hover:text-white transition-colors">./contact</a>
        </nav>
        <div className="text-white/40 tab-num">v1.0.0</div>
      </div>
    </header>
  );
}
