import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { StatCounter } from "@/components/stat-counter";
import { buildPageMetadata } from "@/lib/seo";
import { profile } from "@/data/profile";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Background, engineering philosophy, and core strengths of Ermias Tsegu — Principal Data Analytics & AI Officer with 11+ years across development, security auditing, enterprise architecture, and AI.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] items-start">
          <div className="space-y-6">
            <SectionHeader
              as="h1"
              eyebrow="About"
              title="From systems code to enterprise data & AI leadership."
              description={profile.about.shortBio}
            />

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {profile.about.extendedBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 rounded-xl bg-[#6387f2] hover:bg-[#5070d0] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                View Career Timeline
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={profile.cvDownloadUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1c203a]/70 hover:border-[#f2d230]/50 text-white px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <FileDown className="h-4 w-4 text-[#f2d230]" aria-hidden="true" />
                Download CV PDF
              </a>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 space-y-5">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-sm rounded-xl overflow-hidden border border-white/10 bg-white">
              <Image
                src={profile.profileImage}
                alt={profile.name}
                fill
                className="object-cover object-top scale-x-[-1]"
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-white">{profile.name}</h2>
              <p className="text-sm font-medium text-[#f2d230]">{profile.role}</p>
              <p className="text-xs text-muted-foreground">{profile.organization}</p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#6387f2]" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
              <div>
                <span className="text-white/90 font-medium">Languages:</span>{" "}
                {profile.languages.join(", ")}
              </div>
              <div>
                <span className="text-white/90 font-medium">Experience:</span>{" "}
                {profile.yearsOfExperience} years
              </div>
            </div>
          </aside>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.statCounters.map((item) => (
            <StatCounter key={item.label} item={item} />
          ))}
        </div>
      </Reveal>

      {/* How I Work */}
      <Reveal>
        <section className="space-y-6">
          <SectionHeader
            eyebrow="Working Style"
            title="How I Work"
            description="Principles shaped by regulated banking platforms, security evaluations, and end-to-end software delivery."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {profile.about.howIWork.map((principle, idx) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 hover:border-[#6387f2]/40 transition-colors"
              >
                <span className="text-xs font-mono text-[#f2d230]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Core Strengths */}
      <Reveal>
        <section className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 space-y-6">
          <SectionHeader
            eyebrow="Capabilities"
            title="Core Strengths"
            actionHref="/skills"
            actionLabel="Full skills map"
          />

          <ul className="grid gap-3 sm:grid-cols-2">
            {profile.about.coreStrengths.map((strength) => (
              <li
                key={strength}
                className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0e1126]/60 p-4 text-sm text-white/90"
              >
                <CheckCircle2
                  className="h-4 w-4 text-[#f2d230] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
