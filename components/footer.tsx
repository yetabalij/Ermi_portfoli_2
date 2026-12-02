import Link from "next/link";
import { Linkedin, Github, Twitter, Youtube, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Publications", href: "/publications" },
  { label: "Education", href: "/education" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];

const socialIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  X: Twitter,
  YouTube: Youtube,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0e20] print:hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#6387f2]/20 border border-[#6387f2]/40 text-xs font-mono text-[#f2d230]">
                {profile.monogram}
              </span>
              <span className="text-base font-bold text-white">
                {profile.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              {profile.role} at {profile.organization}. Building data platforms,
              enterprise architectures, and applied AI systems.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#f2d230]" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.primaryEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#6387f2]" aria-hidden="true" />
                {profile.primaryEmail}
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] mb-3">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#f2d230] mb-3">
              Connect
            </h2>
            <div className="flex items-center gap-2.5">
              {profile.socials.map((social) => {
                const Icon =
                  socialIcons[social.name as keyof typeof socialIcons];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="p-2.5 rounded-xl border border-white/10 bg-[#1c203a] text-white hover:bg-[#6387f2] hover:border-[#6387f2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Next.js App Router · Tailwind CSS · Deployed on Netlify</p>
        </div>
      </div>
    </footer>
  );
}
