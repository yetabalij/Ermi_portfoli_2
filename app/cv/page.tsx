import { FileDown, Mail, MapPin, Phone, Globe } from "lucide-react";
import { PrintCvButton } from "@/components/print-cv-button";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buildPageMetadata } from "@/lib/seo";
import { certifications, degrees } from "@/data/education";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { publications } from "@/data/publications";
import { skillGroups } from "@/data/skills";

export const metadata = buildPageMetadata({
  title: "Curriculum Vitae",
  description:
    "Web CV of Ermias Tsegu — Principal Data Analytics & AI Officer, MSc in Computer Science, TOGAF 9 Foundation, with 11+ years of experience.",
  path: "/cv",
});

export default function CvPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 print:hidden">
          <SectionHeader
            as="h1"
            eyebrow="Curriculum Vitae"
            title="Web CV"
            description="Sanitized public resume reflecting current role, education, certifications, publications, and 11-year career progression."
          />
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <PrintCvButton />
            <a
              href={profile.cvDownloadUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-[#f2d230] hover:bg-[#e5c524] text-[#0e1126] px-4 py-2 text-sm font-semibold transition-colors"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.04}>
        <article className="print-cv rounded-3xl border border-white/10 bg-[#1c203a]/75 p-6 sm:p-10 space-y-8 print:border-none print:bg-white print:text-[#0e1126] print:p-0">
          {/* Header */}
          <header className="border-b border-white/10 pb-6 space-y-3 print:border-gray-300">
            <h2 className="text-2xl sm:text-3xl font-bold text-white print:text-[#0e1126]">
              {profile.fullName}
            </h2>
            <p className="text-base font-semibold text-[#f2d230] print:text-[#1c203a]">
              {profile.role} · {profile.organization}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-muted-foreground print:text-gray-700">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#6387f2]" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.primaryEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#6387f2]" aria-hidden="true" />
                {profile.emails.join(" / ")}
              </a>
              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#6387f2]" aria-hidden="true" />
                {profile.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-[#6387f2]" aria-hidden="true" />
                {profile.siteUrl.replace("https://", "")}
              </span>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] print:text-gray-800">
              Executive Profile
            </h3>
            <p className="text-sm text-white/90 leading-relaxed print:text-gray-800">
              {profile.about.shortBio}
            </p>
          </section>

          {/* Experience */}
          <section className="space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] print:text-gray-800">
              Work Experience
            </h3>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="border-l-2 border-[#6387f2]/40 pl-4 space-y-1.5 print:border-gray-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h4 className="text-base font-bold text-white print:text-[#0e1126]">
                      {exp.title}
                    </h4>
                    <span className="text-xs font-mono text-[#f2d230] print:text-gray-600">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#6387f2] print:text-gray-700">
                    {exp.organization} · {exp.location}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex items-start gap-2 print:text-gray-800"
                      >
                        <span aria-hidden="true">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <div className="grid gap-6 md:grid-cols-2 pt-2 border-t border-white/10 print:border-gray-300">
            <section className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] print:text-gray-800">
                Education
              </h3>
              <ul className="space-y-3">
                {degrees.map((d) => (
                  <li key={d.degree} className="space-y-0.5">
                    <p className="text-sm font-bold text-white print:text-[#0e1126]">
                      {d.degree}
                      {d.specialization ? ` (${d.specialization})` : ""}
                    </p>
                    <p className="text-xs text-muted-foreground print:text-gray-700">
                      {d.institution} · Awarded {d.awarded}
                    </p>
                    {d.thesis && (
                      <p className="text-xs text-white/80 italic print:text-gray-700">
                        Thesis: {d.thesis.title}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] print:text-gray-800">
                Certifications
              </h3>
              <ul className="space-y-2.5">
                {certifications.map((c) => (
                  <li key={c.name} className="space-y-0.5">
                    <p className="text-sm font-bold text-white print:text-[#0e1126]">
                      {c.name}
                    </p>
                    <p className="text-xs text-muted-foreground print:text-gray-700">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Publications */}
          <section className="space-y-3 pt-2 border-t border-white/10 print:border-gray-300">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] print:text-gray-800">
              Selected Publications
            </h3>
            <ul className="space-y-2">
              {publications.map((pub) => (
                <li
                  key={pub.id}
                  className="text-xs sm:text-sm text-white/90 print:text-gray-800"
                >
                  <span className="font-semibold">{pub.title}</span>
                  {pub.subtitle ? `: ${pub.subtitle}` : ""} —{" "}
                  <span className="text-muted-foreground print:text-gray-600">
                    {pub.publisher} ({pub.year})
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Skills Summary */}
          <section className="space-y-3 pt-2 border-t border-white/10 print:border-gray-300">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] print:text-gray-800">
              Core Capabilities
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.id} className="space-y-1">
                  <p className="text-xs font-semibold text-white print:text-[#0e1126]">
                    {group.title}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed print:text-gray-700">
                    {group.items.slice(0, 6).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </Reveal>
    </div>
  );
}
