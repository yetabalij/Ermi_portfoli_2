import { Quote } from "lucide-react";
import type { RecognitionQuote } from "@/data/education";
import { cn } from "@/lib/utils";

interface QuoteCardProps {
  item: RecognitionQuote;
  className?: string;
}

export function QuoteCard({ item, className }: QuoteCardProps) {
  return (
    <figure
      className={cn(
        "relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 hover:border-[#f2d230]/40 transition-colors",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f2d230]/12 border border-[#f2d230]/30 px-3 py-1 text-xs font-medium text-[#f2d230]">
            {item.organization}
          </span>
          <Quote className="h-5 w-5 text-[#6387f2]/70 shrink-0" aria-hidden="true" />
        </div>

        <h3 className="text-base font-semibold text-white mb-3">
          {item.title}
        </h3>

        <blockquote className="font-serif italic text-base sm:text-lg text-white/90 leading-relaxed">
          “{item.quote}”
        </blockquote>
      </div>

      <figcaption className="mt-6 pt-4 border-t border-white/10">
        <div className="text-sm font-medium text-white">{item.attribution}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{item.context}</div>
      </figcaption>
    </figure>
  );
}
