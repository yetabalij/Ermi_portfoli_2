import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
  align = "left",
  as = "h2",
  className,
}: SectionHeaderProps) {
  const Heading = as;
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        centered
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("space-y-2.5", centered ? "text-center" : "max-w-2xl")}>
        <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#f2d230]">
          <span className="h-px w-5 bg-[#f2d230]/70" aria-hidden="true" />
          {eyebrow}
        </p>
        <Heading
          className={cn(
            "font-bold tracking-tight text-white",
            as === "h1"
              ? "text-3xl sm:text-4xl lg:text-5xl leading-[1.12]"
              : "text-2xl sm:text-3xl leading-[1.18]"
          )}
        >
          {title}
        </Heading>
        {description && (
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6387f2] hover:text-[#f2d230] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-0.5"
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
