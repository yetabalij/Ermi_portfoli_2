import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { SkillGroup } from "@/components/skill-group";
import { buildPageMetadata } from "@/lib/seo";
import { skillGroups } from "@/data/skills";

export const metadata = buildPageMetadata({
  title: "Skills",
  description:
    "Grouped capability map spanning Data & AI (Power BI, Metabase, lakehouse design, RAG), Enterprise Architecture (TOGAF, ESB, API Gateway), Security, Software Engineering, and Tools.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Capabilities"
          title="Grouped Capability Map"
          description="Technical and architectural skills accumulated over 11 years across Data & AI, Enterprise Architecture, Security Auditing, Software Engineering, and platform tooling."
          actionHref="/experience"
          actionLabel="See applied in roles"
        />
      </Reveal>

      <div className="space-y-6">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.id} delay={idx * 0.04}>
            <SkillGroup group={group} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
