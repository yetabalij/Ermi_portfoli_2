import { Cpu, Layers, ShieldCheck, Code2, Wrench } from "lucide-react";
import type { SkillGroupData } from "@/data/skills";
import { cn } from "@/lib/utils";

const iconMap: Record<string, typeof Cpu> = {
  "data-ai": Cpu,
  architecture: Layers,
  security: ShieldCheck,
  engineering: Code2,
  tools: Wrench,
};

interface SkillGroupProps {
  group: SkillGroupData;
  className?: string;
}

export function SkillGroup({ group, className }: SkillGroupProps) {
  const Icon = iconMap[group.id] ?? Code2;
  const isGold = group.accent === "gold";

  return (
    <section
      aria-labelledby={`skill-group-${group.id}`}
      className={cn(
        "rounded-2xl border border-white/10 bg-[#1c203a]/70 p-6 sm:p-8 transition-colors",
        isGold
          ? "hover:border-[#f2d230]/40"
          : "hover:border-[#6387f2]/40",
        className
      )}
    >
      <div className="flex items-start gap-4 mb-6">
        <div
          className={cn(
            "p-3 rounded-xl border shrink-0",
            isGold
              ? "bg-[#f2d230]/12 border-[#f2d230]/30 text-[#f2d230]"
              : "bg-[#6387f2]/14 border-[#6387f2]/30 text-[#6387f2]"
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2
            id={`skill-group-${group.id}`}
            className="text-xl font-bold text-white tracking-tight"
          >
            {group.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
            {group.subtitle}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {group.items.map((skill) => (
          <li
            key={skill}
            className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-[#0e1126]/60 px-3.5 py-2.5 text-sm text-white/90"
          >
            <span
              className={cn(
                "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                isGold ? "bg-[#f2d230]" : "bg-[#6387f2]"
              )}
              aria-hidden="true"
            />
            <span className="leading-snug">{skill}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
