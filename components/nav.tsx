"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Publications", href: "/publications" },
  { label: "Education", href: "/education" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0e1126]/85 backdrop-blur-md print:hidden">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-white font-bold tracking-tight hover:text-[#f2d230] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1.5 py-1"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#6387f2]/20 border border-[#6387f2]/40 text-xs font-mono text-[#f2d230]">
            {profile.monogram}
          </span>
          <span className="text-sm sm:text-base">{profile.name}</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    active
                      ? "bg-[#1c203a] text-[#f2d230] font-medium border border-[#f2d230]/30"
                      : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden xl:flex items-center gap-2">
          <a
            href={profile.cvDownloadUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#f2d230] hover:bg-[#e5c524] text-[#0e1126] px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            CV PDF
          </a>
        </div>

        {/* Mobile Drawer */}
        <div className="xl:hidden flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="border-white/15 bg-[#1c203a]/70 text-white hover:bg-[#1c203a] hover:text-[#f2d230]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-[#0e1126] border-l border-white/10 text-white w-[85vw] max-w-xs"
            >
              <SheetHeader className="border-b border-white/10 pb-4">
                <SheetTitle className="text-left text-white flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#6387f2]/20 border border-[#6387f2]/40 text-xs font-mono text-[#f2d230]">
                    {profile.monogram}
                  </span>
                  {profile.name}
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1.5 px-4 py-4">
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-xl px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        active
                          ? "bg-[#1c203a] text-[#f2d230] font-semibold border border-[#f2d230]/35"
                          : "text-muted-foreground hover:text-white hover:bg-white/5"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="pt-4 mt-2 border-t border-white/10">
                  <a
                    href={profile.cvDownloadUrl}
                    download
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f2d230] hover:bg-[#e5c524] text-[#0e1126] px-4 py-2.5 text-sm font-semibold transition-colors"
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    Download Sanitized CV
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
