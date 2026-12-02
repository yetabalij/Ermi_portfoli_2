import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { buildPageMetadata } from "@/lib/seo";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "Project details",
      path: `/projects/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.tagline,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <div className="space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[#f2d230] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#f2d230]">
                {project.category}
              </span>
              <span className="text-muted-foreground">·</span>
              <span className="text-xs font-mono text-muted-foreground">
                {project.period}
              </span>
              <Badge
                variant="outline"
                className="border-[#6387f2]/35 bg-[#6387f2]/12 text-[#b9c9ff] text-xs font-normal"
              >
                {project.status}
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {project.title}
            </h1>
            <p className="text-lg font-serif text-white/90 leading-relaxed">
              {project.tagline}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6387f2] hover:bg-[#5070d0] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Visit Live Site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1c203a] hover:border-[#f2d230]/50 text-white px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View Source Repository
              </a>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.04}>
        <div className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">Role: </span>
              <span className="font-semibold text-white">{project.role}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-[#0e1126]/80 border border-white/10 text-white/90 text-xs font-normal"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[#f2d230]">
              Problem Statement
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[#6387f2]">
              Engineering Approach
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.solution}
            </p>
          </section>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <section className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[#6387f2]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-white">Architecture & Components</h2>
          </div>
          <ul className="space-y-3">
            {project.architecture.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#6387f2] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal delay={0.1}>
        <section className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-white">Key Highlights</h2>
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
              >
                <CheckCircle2
                  className="h-4 w-4 text-[#f2d230] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
