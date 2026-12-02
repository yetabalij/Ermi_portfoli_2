import { Award, GraduationCap } from "lucide-react";
import { QuoteCard } from "@/components/quote-card";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buildPageMetadata } from "@/lib/seo";
import { certifications, degrees, recognitions } from "@/data/education";

export const metadata = buildPageMetadata({
  title: "Education & Recognition",
  description:
    "MSc in Computer Science (Addis Ababa University, July 2024), BSc in Computer Engineering (Hawassa University), TOGAF 9 Foundation, CNSS, NSE 1, and professional recognition quotes.",
  path: "/education",
});

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Academic & Credentials"
          title="Education, Certifications & Recognition"
          description="Formal academic degrees, industry certifications in enterprise architecture and cybersecurity, and official recognition from banking engagements."
        />
      </Reveal>

      {/* Degrees & Certifications */}
      <Reveal delay={0.04}>
        <div className="grid gap-6 lg:grid-cols-2 items-stretch">
          <section
            aria-labelledby="degrees-heading"
            className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-[#6387f2]/15 border border-[#6387f2]/30 text-[#6387f2]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 id="degrees-heading" className="text-xl font-bold text-white">
                Academic Degrees
              </h2>
            </div>

            <div className="space-y-6 flex-1">
              {degrees.map((item) => (
                <article
                  key={item.degree}
                  className="rounded-xl border border-white/8 bg-[#0e1126]/60 p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {item.degree}
                    </h3>
                    <span className="text-xs font-mono text-[#f2d230]">
                      {item.awarded}
                    </span>
                  </div>
                  {item.specialization && (
                    <p className="text-sm text-[#6387f2] font-medium">
                      Specialization: {item.specialization}
                    </p>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {item.institution}
                  </p>
                  {item.thesis && (
                    <div className="mt-3 pt-3 border-t border-white/10 text-xs text-white/85 space-y-1">
                      <p className="font-mono uppercase tracking-wider text-[#f2d230]">
                        MSc Thesis · Grade: {item.thesis.grade}
                      </p>
                      <p className="leading-relaxed">“{item.thesis.title}”</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="certs-heading"
            className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-[#f2d230]/12 border border-[#f2d230]/30 text-[#f2d230]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 id="certs-heading" className="text-xl font-bold text-white">
                Certifications
              </h2>
            </div>

            <div className="space-y-4 flex-1">
              {certifications.map((cert) => (
                <article
                  key={cert.name}
                  className="rounded-xl border border-white/8 bg-[#0e1126]/60 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-[#6387f2] mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="text-xs font-mono text-[#f2d230] shrink-0">
                    {cert.date}
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </Reveal>

      {/* Recognition Quotes */}
      <Reveal delay={0.08}>
        <section className="space-y-6">
          <SectionHeader
            eyebrow="Endorsements & Recognition"
            title="Official Appreciation & Recommendations"
            description="Selected excerpts from executive appreciation and compliance audit recognition letters."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {recognitions.map((quote) => (
              <QuoteCard key={quote.id} item={quote} />
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
