"use client";

import { useState } from "react";
import { Lock, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  careerStages,
  type CareerStage,
  type ExperienceItem,
} from "@/data/experience";
import { cn } from "@/lib/utils";

interface TimelineProps {
  items: ExperienceItem[];
}

export function Timeline({ items }: TimelineProps) {
  const [selectedStage, setSelectedStage] = useState<"All" | CareerStage>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((item) => [item.id, true]))
  );

  const filteredItems =
    selectedStage === "All"
      ? items
      : items.filter((item) => item.stage === selectedStage);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      {/* Interactive stage filter */}
      <div
        role="tablist"
        aria-label="Filter career timeline by stage"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedStage === "All"}
          onClick={() => setSelectedStage("All")}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            selectedStage === "All"
              ? "bg-[#f2d230] text-[#0e1126] border-[#f2d230] font-semibold"
              : "bg-[#1c203a]/70 text-muted-foreground border-white/10 hover:text-white hover:border-white/25"
          )}
        >
          All Stages ({items.length})
        </button>

        {careerStages.map((stage) => {
          const active = selectedStage === stage;
          return (
            <button
              key={stage}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedStage(stage)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                active
                  ? "bg-[#6387f2] text-white border-[#6387f2] font-semibold"
                  : "bg-[#1c203a]/70 text-muted-foreground border-white/10 hover:text-white hover:border-white/25"
              )}
            >
              {stage}
            </button>
          );
        })}
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-9">
        <div
          className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#f2d230] via-[#6387f2]/60 to-[#4a4d5c]"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {filteredItems.map((exp) => {
            const isExpanded = expandedIds[exp.id] ?? true;

            return (
              <article
                key={exp.id}
                className={cn(
                  "relative rounded-2xl border bg-[#1c203a]/75 p-5 sm:p-7 transition-colors",
                  exp.current
                    ? "border-[#f2d230]/45 shadow-lg shadow-[#f2d230]/5"
                    : "border-white/10 hover:border-[#6387f2]/40"
                )}
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[21px] sm:-left-[29px] top-7 h-3 w-3 rounded-full border-2 border-[#0e1126]",
                    exp.current
                      ? "bg-[#f2d230] shadow-[0_0_12px_rgba(242,210,48,0.7)]"
                      : "bg-[#6387f2]"
                  )}
                />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#f2d230]">
                        {exp.stage}
                      </span>
                      {exp.current && (
                        <Badge className="bg-[#f2d230] text-[#0e1126] hover:bg-[#f2d230] text-[11px] font-semibold">
                          Current Role
                        </Badge>
                      )}
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {exp.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="font-medium text-[#6387f2]">
                        {exp.organization}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-full border border-white/15 bg-[#0e1126]/70 px-3 py-1 text-xs font-mono text-white/90">
                      {exp.period}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleItem(exp.id)}
                      aria-expanded={isExpanded}
                      aria-label={
                        isExpanded
                          ? `Collapse details for ${exp.title}`
                          : `Expand details for ${exp.title}`
                      }
                      className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-muted-foreground hover:text-white hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {exp.summary}
                </p>

                {isExpanded && (
                  <div className="mt-4 space-y-4">
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-white/85 leading-relaxed"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#f2d230]/80 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.confidentialityNote && (
                      <div className="flex items-start gap-2 rounded-xl border border-[#6387f2]/25 bg-[#6387f2]/10 px-3.5 py-2.5 text-xs text-white/80">
                        <Lock
                          className="h-3.5 w-3.5 text-[#6387f2] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{exp.confidentialityNote}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-white/6 text-white/85 border border-white/10 text-xs font-normal"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
