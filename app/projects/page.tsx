import Link from "next/link";
import { Lock } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buildPageMetadata } from "@/lib/seo";
import { projects } from "@/data/projects";

export const metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Selected public software and AI engineering projects including analytics-agent, Travel Addis, and RealTimeBook.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Portfolio"
          title="Selected Projects"
          description="Public web applications and open-source AI engineering projects with architecture notes and live links."
        />
      </Reveal>

      <Reveal delay={0.04}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <aside className="rounded-2xl border border-[#6387f2]/30 bg-[#1c203a]/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-[#6387f2] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-white">
                Enterprise Banking Work
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Banking initiatives—including Power BI & Metabase dashboards, financial
                data lakehouse design, internal RAG assistants, credit scoring, and
                ESB/API Gateway platforms—reside in private repositories and are
                summarized at a high level under Experience.
              </p>
            </div>
          </div>
          <Link
            href="/experience"
            className="text-sm font-semibold text-[#f2d230] hover:underline shrink-0"
          >
            View Experience →
          </Link>
        </aside>
      </Reveal>
    </div>
  );
}
