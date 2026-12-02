import { BookOpen, ExternalLink, FileText, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buildPageMetadata } from "@/lib/seo";
import { publications } from "@/data/publications";

export const metadata = buildPageMetadata({
  title: "Publications",
  description:
    "Books on Generative AI Essentials and Information Security Policies, a lead-authored Springer Nature academic book chapter on ensemble-based machine learning, and an MSc thesis on ensemble-based DDoS detection in SDN.",
  path: "/publications",
});

export default function PublicationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Publications & Research"
          title="Books, Machine Learning Chapter & MSc Thesis"
          description="Published books on Generative AI and Information Security governance, a lead-authored Springer Nature chapter on ensemble-based machine learning, and graduate research at Addis Ababa University."
        />
      </Reveal>

      <div className="space-y-6">
        {publications.map((pub, idx) => {
          const Icon =
            pub.type === "MSc Thesis"
              ? GraduationCap
              : pub.type === "Academic Chapter"
                ? FileText
                : BookOpen;

          return (
            <Reveal key={pub.id} delay={idx * 0.04}>
              <article className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 hover:border-[#f2d230]/40 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#6387f2]/15 border border-[#6387f2]/30 text-[#6387f2] shrink-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className="border-[#f2d230]/35 bg-[#f2d230]/10 text-[#f2d230] text-xs font-normal"
                        >
                          {pub.type}
                        </Badge>
                        <span className="text-xs font-mono text-muted-foreground">
                          {pub.year}
                        </span>
                        {pub.identifier && (
                          <span className="text-xs font-mono text-white/75">
                            · {pub.identifier}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                        {pub.title}
                      </h2>
                      {pub.subtitle && (
                        <p className="text-sm font-serif italic text-white/85">
                          {pub.subtitle}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[#6387f2] font-medium">
                        {pub.publisher} · {pub.role}
                      </p>
                    </div>
                  </div>

                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#6387f2] hover:bg-[#5070d0] text-white px-4 py-2.5 text-sm font-semibold transition-colors shrink-0 self-start"
                    >
                      {pub.linkLabel ?? "Visit"}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {pub.description}
                </p>

                <ul className="mt-4 space-y-2 pt-4 border-t border-white/10">
                  {pub.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#f2d230] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
