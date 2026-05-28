import { MonoNav } from "@/components/mono/MonoNav";
import { MonoHero } from "@/components/mono/MonoHero";
import { MonoAbout } from "@/components/mono/MonoAbout";
import { MonoExperience } from "@/components/mono/MonoExperience";
import { MonoProjects } from "@/components/mono/MonoProjects";
import { MonoStack } from "@/components/mono/MonoStack";
import { MonoContact } from "@/components/mono/MonoContact";
import { MonoFooter } from "@/components/mono/MonoFooter";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#e8e6e1] font-mono">
      <MonoNav />
      <MonoHero />
      <MonoAbout />
      <MonoExperience />
      <MonoProjects />
      <MonoStack />
      <MonoContact />
      <MonoFooter />
    </main>
  );
}
