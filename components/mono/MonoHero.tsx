import { profile } from "@/lib/content";
import { Reveal } from "../client/Reveal";

export function MonoHero() {
  return (
    <section className="pt-16 md:pt-24 pb-12 md:pb-16">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        <Reveal className="flex items-center gap-2 text-[11px] text-white/50 mb-8">
          <span className="text-green-400">$</span>
          <span>whoami</span>
          <span className="inline-block w-2 h-3 bg-green-400 animate-blink" />
        </Reveal>

        <Reveal delay={0.1} className="mb-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-white font-medium">
            {profile.name}
          </h1>
          <div className="text-white/60 text-base md:text-lg mt-3">
            <span className="text-green-400">&gt;</span> Frontend-Heavy Engineer{" "}
            <span className="text-white/40">·</span> React Native{" "}
            <span className="text-white/40">·</span> Backend{" "}
            <span className="text-white/40">·</span> end-to-end ownership
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-10 max-w-[60ch] text-[14px] leading-relaxed text-white/70">
          <span className="text-white/40 mr-2">/*</span>
          {profile.blurb}
          <span className="text-white/40 ml-2">*/</span>
        </Reveal>

        <Reveal delay={0.35} className="mt-10 grid grid-cols-12 gap-4 text-[11px] border-t border-white/10 pt-6">
          <div className="col-span-6 md:col-span-3">
            <div className="text-white/40 mb-1">--location</div>
            <div className="text-white">{profile.location}</div>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="text-white/40 mb-1">--role</div>
            <div className="text-white">SWE @ UIX Labs</div>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="text-white/40 mb-1">--status</div>
            <div className="text-green-400">● available</div>
          </div>
          <div className="col-span-6 md:col-span-3">
            <div className="text-white/40 mb-1">--since</div>
            <div className="text-white tab-num">2024-06</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
