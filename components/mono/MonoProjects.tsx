import { projects } from "@/lib/content";
import { Reveal } from "../client/Reveal";
import { ProjectCarousel } from "../client/ProjectCarousel";
import Link from "next/link";

export function MonoProjects() {
  return (
    <section id="work" className="py-14 md:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        <Reveal className="text-[11px] text-white/40 mb-8">
          <div className="text-green-400">$ ls projects/ --sort=year</div>
          <div className="mt-1 text-white/30">
            6 entries · frontend, react-native, full-stack
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal
              key={p.index}
              delay={i * 0.06}
              className="border border-white/10 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-colors"
            >
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-[11px]">
                <span className="text-white/50 flex items-center gap-2">
                  <span className="text-green-400">●</span>
                  {p.index}_{p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                </span>
                <span className="text-white/30 tab-num">{p.year}</span>
              </div>

              {p.images && p.images.length > 0 && (
                <div className="border-b border-white/10">
                  <ProjectCarousel
                    images={p.images}
                    alt={p.imageAlt ?? p.title}
                    surface={p.surface ?? "web"}
                    index={p.index}
                    year={p.year}
                    discipline={p.discipline[0]}
                  />
                </div>
              )}

              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="text-lg md:text-xl text-white font-medium">
                    {p.href ? (
                      <Link
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-green-400 transition-colors"
                      >
                        {p.title} <span className="text-white/40">↗</span>
                      </Link>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <span className="flex gap-1">
                    {p.discipline.map((d) => (
                      <span
                        key={d}
                        className="text-[9.5px] uppercase tracking-[0.12em] text-white/50 border border-white/15 px-1.5 py-0.5"
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </div>

                <p className="text-[13px] text-white/60 mb-4">{p.tagline}</p>

                <ul className="space-y-1.5 mb-4">
                  {p.bullets.slice(0, 3).map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-[12.5px] text-white/70 leading-snug"
                    >
                      <span className="text-green-400 mt-[2px]">›</span>
                      <span className="line-clamp-2">{b}</span>
                    </li>
                  ))}
                </ul>

                {p.metrics && (
                  <div className="grid grid-cols-3 gap-2 mb-4 border-t border-white/10 pt-3">
                    {p.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-sm text-green-400 tab-num font-medium">
                          {m.value}
                        </div>
                        <div className="text-[9.5px] text-white/40 mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1 text-[10px] text-white/40">
                  {p.stack.slice(0, 5).map((s) => (
                    <span key={s} className="border border-white/10 px-1.5 py-0.5">
                      {s}
                    </span>
                  ))}
                  {p.stack.length > 5 && (
                    <span className="px-1.5 py-0.5">+{p.stack.length - 5}</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
