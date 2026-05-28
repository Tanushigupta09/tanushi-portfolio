import { Reveal } from "../client/Reveal";
import { experience } from "@/lib/content";

export function MonoExperience() {
  return (
    <section id="experience" className="py-14 md:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid grid-cols-12 gap-6">
        <Reveal className="col-span-12 md:col-span-3 text-[11px] text-white/40">
          <div className="text-green-400">$ ls -la experience/</div>
        </Reveal>
        <div className="col-span-12 md:col-span-9">
          <Reveal className="border border-white/10 rounded-sm bg-white/[0.02]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px]">
              <span className="text-white/50">~/experience/uix-labs.md</span>
              <span className="text-white/30 tab-num">{experience.period}</span>
            </div>
            <div className="p-5 md:p-6">
              <div className="text-base md:text-lg text-white font-medium">
                {experience.role} <span className="text-white/50">·</span>{" "}
                <span className="text-green-400">{experience.company}</span>
              </div>
              <p className="text-[14px] text-white/65 mt-2 max-w-[60ch] leading-relaxed">
                {experience.summary}
              </p>
              <ul className="mt-5 space-y-2">
                {experience.highlights.map((h, i) => (
                  <li key={h} className="flex gap-3 text-[13px] leading-relaxed text-white/75">
                    <span className="text-green-400 mt-[1px] tab-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
