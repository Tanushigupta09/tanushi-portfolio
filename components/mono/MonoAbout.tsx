import { Reveal } from "../client/Reveal";
import { profile } from "@/lib/content";

export function MonoAbout() {
  return (
    <section id="about" className="py-14 md:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid grid-cols-12 gap-6">
        <Reveal className="col-span-12 md:col-span-3 text-[11px] text-white/40">
          <div className="text-green-400">$ cat about.md</div>
        </Reveal>
        <div className="col-span-12 md:col-span-9">
          <Reveal className="text-lg md:text-2xl leading-[1.4] text-white/85 max-w-[55ch] font-medium">
            {profile.longBlurb}
          </Reveal>
          <Reveal delay={0.2} className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-6 max-w-[60ch]">
            <Stat n="06" label="platforms" />
            <Stat n="02" label="mobile apps" />
            <Stat n="2+" label="years" />
            <Stat n="1.4s" label="LCP best" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="text-2xl md:text-3xl text-white tab-num font-medium">{n}</div>
      <div className="text-[11px] text-white/40 mt-1">{label}</div>
    </div>
  );
}
