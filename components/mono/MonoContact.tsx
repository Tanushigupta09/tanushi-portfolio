import { Reveal } from "../client/Reveal";
import { profile } from "@/lib/content";

export function MonoContact() {
  return (
    <section id="contact" className="py-16 md:py-24 border-t border-white/10">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        <Reveal className="text-[11px] text-white/40 mb-8">
          <div className="text-green-400">$ ./contact --start-conversation</div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl md:text-5xl text-white font-medium leading-tight">
            let&apos;s build{" "}
            <span className="text-white/50">something.</span>
            <span className="inline-block w-3 h-7 md:h-12 bg-green-400 ml-2 align-middle animate-blink" />
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 grid grid-cols-12 gap-5">
          <Field
            className="col-span-12 md:col-span-6"
            label="--email"
            value={profile.email}
            href={`mailto:${profile.email}`}
          />
          <Field
            className="col-span-12 md:col-span-3"
            label="--linkedin"
            value="@tanushi"
            href={profile.linkedin}
            external
          />
          <Field
            className="col-span-12 md:col-span-3"
            label="--phone"
            value={profile.phone}
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  href,
  external,
  className,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="text-[11px] text-white/40 mb-1">{label}</div>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="text-white text-base md:text-lg hover:text-green-400 transition-colors break-all"
      >
        {value}
        {external && " ↗"}
      </a>
    </div>
  );
}
