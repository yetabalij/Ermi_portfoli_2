import Link from "next/link";
import { ArrowUpRight, ArrowRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 transition-all duration-300 hover:border-[#6387f2]/50 hover:bg-[#232849]/75",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-mono uppercase tracking-wider text-[#f2d230]">
            {project.category}
          </span>
          <Badge
            variant="outline"
            className="border-[#6387f2]/35 bg-[#6387f2]/12 text-[#b9c9ff] text-[11px] font-normal"
          >
            {project.status}
          </Badge>
        </div>

        <h3 className="text-xl font-bold text-white group-hover:text-[#f2d230] transition-colors">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {project.summary}
        </p>

        <p className="mt-3 text-xs text-muted-foreground">
          <span className="text-white/90 font-medium">Role:</span> {project.role}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-white/6 hover:bg-white/10 text-white/85 border border-white/10 text-xs font-normal"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#f2d230] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-0.5"
        >
          Case Details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#6387f2] hover:text-[#6387f2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Repo
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#6387f2] hover:bg-[#5070d0] px-3 py-1.5 text-xs font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
