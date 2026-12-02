import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Database,
  FileDown,
  GraduationCap,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { StatCounter } from "@/components/stat-counter";
import { buildPageMetadata } from "@/lib/seo";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

export const metadata = buildPageMetadata({
  title: `${profile.role}`,
  description: profile.heroSubheadline,
  path: "/",
});

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative border-b border-white/10 bg-grid-pattern">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#6387f2]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-[#f2d230]/8 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#f2d230]/35 bg-[#f2d230]/10 px-3.5 py-1.5 text-xs font-medium text-[#f2d230]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{profile.role} · {profile.organization}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                  {profile.name}
                </h1>
                <p className="text-xl sm:text-2xl font-serif text-white/95 leading-snug max-w-2xl">
                  {profile.heroHeadline}
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                  {profile.heroSubheadline}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f2d230] hover:bg-[#e5c524] text-[#0e1126] px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  Explore 11-Year Arc
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6387f2] hover:bg-[#5070d0] text-white px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={profile.cvDownloadUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1c203a]/80 hover:border-[#f2d230]/50 text-white px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <FileDown className="h-4 w-4 text-[#f2d230]" aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>

            {/* Profile Portrait */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-full border border-dashed border-[#6387f2]/40"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 rounded-full bg-[#6387f2]/20 blur-2xl scale-105"
                  aria-hidden="true"
                />
                <div className="relative h-52 w-52 sm:h-64 sm:w-64 lg:h-72 lg:w-72 rounded-full overflow-hidden border-4 border-[#6387f2] shadow-2xl shadow-[#6387f2]/20 bg-white">
                  <Image
                    src={profile.profileImage}
                    alt={`${profile.name} — ${profile.role}`}
                    fill
                    className="object-cover object-center scale-x-[-1] -translate-x-[10px]"
                    priority
                  />
                </div>
                <div
                  className="absolute -bottom-2 right-2 rounded-full border border-[#0e1126] bg-[#1c203a] px-3 py-1 text-xs font-mono text-[#f2d230] shadow-lg"
                >
                  MSc · TOGAF 9 · 11+ yrs
                </div>
              </div>
            </div>
          </div>

          {/* Career-Arc Strip */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#f2d230]">
                Career Progression · 2015 → Present
              </p>
              <Link
                href="/experience"
                className="text-xs font-medium text-[#6387f2] hover:text-[#f2d230] transition-colors inline-flex items-center gap-1"
              >
                Full timeline
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {profile.careerArc.map((step, index) => {
                const isLast = index === profile.careerArc.length - 1;
                return (
                  <li key={step.stageId}>
                    <Link
                      href="/experience"
                      className={`flex flex-col justify-between h-full rounded-xl border px-3.5 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isLast
                          ? "border-[#f2d230]/45 bg-[#f2d230]/10 hover:bg-[#f2d230]/15"
                          : "border-white/10 bg-[#1c203a]/70 hover:border-[#6387f2]/45"
                      }`}
                    >
                      <span className="text-[11px] font-mono text-muted-foreground">
                        0{index + 1} · {step.period}
                      </span>
                      <span
                        className={`mt-1 text-xs sm:text-sm font-semibold leading-snug ${
                          isLast ? "text-[#f2d230]" : "text-white"
                        }`}
                      >
                        {step.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Stat Counters + Bento Snapshot */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {profile.statCounters.map((item) => (
              <StatCounter key={item.label} item={item} />
            ))}
          </div>
        </Reveal>

        {/* Bento Overview Grid */}
        <Reveal delay={0.05}>
          <div className="grid gap-5 md:grid-cols-12">
            <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6387f2]">
                  <Database className="h-4 w-4" aria-hidden="true" />
                  Current Focus at {profile.organization}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Data Analytics, Lakehouse Design & Applied Generative AI
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Leading BI and analytics reporting across Power BI and Metabase,
                  technical architecture for the financial data lakehouse initiative,
                  Retrieval-Augmented Generation (RAG) employee assistants, and
                  AI-driven credit risk scoring.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {["Power BI", "Metabase", "Data Lakehouse", "RAG", "Agentic AI"].map(
                    (tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-white/6 border border-white/10 text-white/90 text-xs font-normal"
                      >
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f2d230] hover:underline"
                >
                  About how I work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 grid gap-5">
              <div className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#f2d230] mb-2">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    MSc Thesis · July 2024
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">
                    Ensemble-Based DDoS Attack Detection for Software-Defined Networks
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    Addis Ababa University · MSc in Computer Science (Networking &
                    Security), awarded July 4, 2024.
                  </p>
                </div>
                <Link
                  href="/education"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#6387f2] hover:text-[#f2d230] transition-colors"
                >
                  Degrees, certifications & quotes
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6387f2] mb-2">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Architecture & Security Foundations
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    TOGAF® 9 Foundation, CNSS, NSE 1, SWIFT CSCF banking audits, and
                    enterprise ESB & API Gateway delivery.
                  </p>
                </div>
                <Link
                  href="/skills"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#6387f2] hover:text-[#f2d230] transition-colors"
                >
                  Explore capability map
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-white/10 bg-[#141832]/55">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="Selected Work"
              title="Featured Projects"
              description="Open-source AI systems and production web applications. Enterprise banking projects are summarized under Experience and maintained in private repositories."
              actionHref="/projects"
              actionLabel="All projects"
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Publications Teaser */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="Writing & Research"
              title="Books, Springer Chapter & MSc Thesis"
              description="Published work spanning Generative AI, information security governance, and SDN security research."
              actionHref="/publications"
              actionLabel="All publications"
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {publications.map((pub) => (
                <article
                  key={pub.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1c203a]/70 p-5 hover:border-[#f2d230]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#f2d230]">
                        {pub.type}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {pub.year}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {pub.publisher}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-white/80">{pub.role}</span>
                    {pub.link ? (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#6387f2] hover:text-[#f2d230] transition-colors"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Open
                      </a>
                    ) : (
                      <Link
                        href="/publications"
                        className="font-semibold text-[#6387f2] hover:text-[#f2d230] transition-colors"
                      >
                        Read abstract
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Call-to-Action */}
      <section className="border-t border-white/10 bg-[#141832]/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <Reveal>
            <div className="rounded-3xl border border-[#6387f2]/30 bg-gradient-to-br from-[#1c203a] via-[#1c203a] to-[#6387f2]/15 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#f2d230]">
                  Let&apos;s Collaborate
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Interested in data platforms, enterprise architecture, or applied AI?
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Reach out directly for advisory, technical leadership, research
                  collaboration, or speaking inquiries.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f2d230] hover:bg-[#e5c524] text-[#0e1126] px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Get in Touch
                </Link>
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0e1126]/60 hover:border-[#6387f2] text-white px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  View Web CV
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
