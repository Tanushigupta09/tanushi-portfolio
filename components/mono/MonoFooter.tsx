export function MonoFooter() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] text-white/40 tab-num">
        <div>© {new Date().getFullYear()} tanushi gupta</div>
        <div className="flex gap-5">
          <span>built · next.js + rsc</span>
          <span className="hidden md:inline">·</span>
          <span>server-rendered</span>
        </div>
        <div className="text-green-400">● status: ok</div>
      </div>
    </footer>
  );
}
