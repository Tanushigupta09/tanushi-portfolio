import { Reveal } from "../client/Reveal";
import { stack } from "@/lib/content";

const groups: { title: string; items: string[] }[] = [
  { title: "frontend & mobile", items: stack.frontend },
  { title: "state & forms", items: stack.state },
  { title: "backend & data", items: stack.backend },
  { title: "infra & delivery", items: stack.infra },
];

export function MonoStack() {
  return (
    <section id="stack" className="py-14 md:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid grid-cols-12 gap-6">
        <Reveal className="col-span-12 md:col-span-3 text-[11px] text-white/40">
          <div className="text-green-400">$ cat stack.json</div>
        </Reveal>
        <div className="col-span-12 md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-5">
          {groups.map((g, gi) => (
            <Reveal
              key={g.title}
              delay={gi * 0.06}
              className="border border-white/10 rounded-sm bg-white/[0.02] p-4"
            >
              <div className="flex items-baseline justify-between mb-3 text-[11px]">
                <span className="text-white/80">{g.title}</span>
                <span className="text-white/30 tab-num">
                  {String(gi + 1).padStart(2, "0")} / 04
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="text-[10.5px] text-white/70 border border-white/10 px-1.5 py-0.5"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
