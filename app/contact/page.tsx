import { Mail, MapPin, Phone, Linkedin, Github, Twitter, Youtube } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { buildPageMetadata } from "@/lib/seo";
import { profile } from "@/data/profile";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Ermias Tsegu — Principal Data Analytics & AI Officer in Addis Ababa, Ethiopia. Email, phone, social profiles, and direct message form.",
  path: "/contact",
});

const socialIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  X: Twitter,
  YouTube: Youtube,
} as const;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Reveal>
        <SectionHeader
          as="h1"
          eyebrow="Contact"
          title="Let's Work Together"
          description="Open to conversations on enterprise data & AI initiatives, architecture advisory, research collaboration, and speaking opportunities."
        />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="rounded-3xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white">Direct Channels</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reach out via the form or connect directly by email, phone, or
                social channels.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3.5 text-sm text-white/90">
                <div className="p-2.5 rounded-xl bg-[#6387f2]/15 border border-[#6387f2]/30 text-[#6387f2]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <span>{profile.location}</span>
              </div>

              {profile.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="flex items-center gap-3.5 text-sm text-white/90 hover:text-[#f2d230] transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-[#6387f2]/15 border border-[#6387f2]/30 text-[#6387f2]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span>{email}</span>
                </a>
              ))}

              <a
                href={profile.phoneHref}
                className="flex items-center gap-3.5 text-sm text-white/90 hover:text-[#f2d230] transition-colors"
              >
                <div className="p-2.5 rounded-xl bg-[#6387f2]/15 border border-[#6387f2]/30 text-[#6387f2]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <span>{profile.phone}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#f2d230]">
                Social Profiles
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {profile.socials.map((social) => {
                  const Icon =
                    socialIcons[social.name as keyof typeof socialIcons];
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0e1126]/60 px-3.5 py-2.5 text-xs font-medium text-white hover:border-[#6387f2] hover:text-[#6387f2] transition-colors"
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </Reveal>
    </div>
  );
}
