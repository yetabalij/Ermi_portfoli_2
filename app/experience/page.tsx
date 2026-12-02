import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { Timeline } from "@/components/timeline";
import { buildPageMetadata } from "@/lib/seo";
import { experiences } from "@/data/experience";

export const metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Interactive 11-year career timeline from System Developer and Application Developer to Security Auditor, Enterprise Architect & QA, API/Integration, and Principal Data Analytics & AI Officer.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Experience · 2015 – Present"
          title="11-Year Career Timeline"
          description="Filter by career stage to trace the progression from C/C++ GIS systems and full-stack engineering to security auditing, enterprise architecture, API integration, and Data Analytics & AI."
          actionHref="/cv"
          actionLabel="View formatted CV"
        />
      </Reveal>

      <Reveal delay={0.05}>
        <Timeline items={experiences} />
      </Reveal>

      <Reveal>
        <div className="rounded-2xl border border-white/10 bg-[#1c203a]/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Looking for public project architectures and open-source implementations?
          </p>
          <Link
            href="/projects"
            className="text-sm font-semibold text-[#f2d230] hover:underline shrink-0"
          >
            Explore public projects →
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
