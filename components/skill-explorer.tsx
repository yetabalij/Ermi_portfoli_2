"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { skillGroups } from "@/data/skills";

const SkillMapScene = dynamic(() => import("@/components/skill-map-scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
      Loading the 3D skills map...
    </div>
  ),
});

type ViewMode = "3d" | "list";

export function SkillExplorer() {
  const [selectedGroupId, setSelectedGroupId] = useState(skillGroups[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("3d");
  const selectedGroup =
    skillGroups.find((group) => group.id === selectedGroupId) ?? skillGroups[0];

  return (
    <section aria-labelledby="skill-explorer-heading" className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#f2d230]">
            Interactive Capability Map
          </p>
          <h2
            id="skill-explorer-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
          >
            Explore the connections
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground leading-relaxed">
            Select a capability to see the roles, projects, and publications
            behind it.
          </p>
        </div>

        <div
          role="group"
          aria-label="Choose map view"
          className="inline-flex w-fit rounded-xl border border-white/10 bg-[#1c203a]/70 p-1"
        >
          {(["3d", "list"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={viewMode === mode}
              onClick={() => setViewMode(mode)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d230] ${
                viewMode === mode
                  ? "bg-[#f2d230] text-[#0e1126]"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              {mode === "3d" ? "3D Map" : "List"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1c203a]/70">
          {viewMode === "3d" ? (
            <div className="skill-map-stage relative min-h-[360px] flex-1 sm:min-h-[420px]">
              <SkillMapScene
                groups={skillGroups}
                selectedGroupId={selectedGroupId}
                onSelect={setSelectedGroupId}
              />
            </div>
          ) : (
            <ul className="grid flex-1 content-start gap-3 p-4 sm:grid-cols-2 sm:p-5">
              {skillGroups.map((group) => {
                const selected = group.id === selectedGroupId;
                const accent =
                  group.accent === "gold" ? "bg-[#f2d230]" : "bg-[#6387f2]";

                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedGroupId(group.id)}
                      className={`flex h-full w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d230] ${
                        selected
                          ? "border-[#f2d230]/45 bg-[#f2d230]/8"
                          : "border-white/10 bg-[#0e1126]/50 hover:border-[#6387f2]/40"
                      }`}
                    >
                      <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${accent}`} />
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {group.title}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {group.items.length} capabilities · {group.evidence.length} evidence links
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 px-4 py-3 text-xs text-muted-foreground sm:px-5">
            {viewMode === "3d" && (
              <span>Drag to rotate · Select a labelled node to explore</span>
            )}
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#f2d230]" aria-hidden="true" />
              Capability cluster
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6387f2]" aria-hidden="true" />
              Related evidence
            </span>
          </div>
        </div>

        <aside
          aria-live="polite"
          aria-labelledby="selected-skill-heading"
          className="rounded-2xl border border-white/10 bg-[#1c203a]/70 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span
              className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                selectedGroup.accent === "gold" ? "bg-[#f2d230]" : "bg-[#6387f2]"
              }`}
              aria-hidden="true"
            />
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Selected capability
              </p>
              <h3
                id="selected-skill-heading"
                className="text-xl font-bold tracking-tight text-white"
              >
                {selectedGroup.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {selectedGroup.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="mb-3 text-xs font-mono uppercase tracking-wider text-[#f2d230]">
              Related capabilities
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedGroup.items.slice(0, 5).map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-[#0e1126]/60 px-2.5 py-1.5 text-xs text-white/85"
                >
                  {item}
                </span>
              ))}
            </div>
            {selectedGroup.items.length > 5 && (
              <Link
                href="#capability-library"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6387f2] transition-colors hover:text-[#f2d230]"
              >
                Browse all {selectedGroup.items.length} skills
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="mb-3 text-xs font-mono uppercase tracking-wider text-[#6387f2]">
              Evidence
            </p>
            <ul className="space-y-2">
              {selectedGroup.evidence.map((item) => (
                <li key={`${item.type}-${item.title}`}>
                  <Link
                    href={item.href}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-white/8 bg-[#0e1126]/50 p-3 transition-colors hover:border-[#6387f2]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d230]"
                  >
                    <span>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        {item.type}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-white group-hover:text-[#f2d230]">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {item.summary}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6387f2]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
