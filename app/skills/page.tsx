import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { SkillExplorer } from "@/components/skill-explorer";
import { SkillGroup } from "@/components/skill-group";
import { buildPageMetadata } from "@/lib/seo";
import { skillGroups } from "@/data/skills";

export const metadata = buildPageMetadata({
  title: "Skills",
  description:
    "Explore an interactive 3D map connecting Data & AI, Enterprise Architecture, Security, and Software Engineering capabilities to roles, projects, and publications.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Capabilities"
          title="Skills connected to real work"
          description="Explore capability clusters and trace them to the projects, roles, and publications that put them into practice."
          actionHref="/experience"
          actionLabel="See applied in roles"
        />
      </Reveal>

      <SkillExplorer />

      <section id="capability-library" className="space-y-6 scroll-mt-24">
        <SectionHeader
          eyebrow="Full Capability Library"
          title="Detailed skills"
          description="Browse the complete set of technical, architectural, and platform capabilities."
        />
        <div className="space-y-6">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04}>
              <SkillGroup group={group} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
