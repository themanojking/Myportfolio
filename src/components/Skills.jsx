import { skills } from "../data";
import SectionHeading from "./SectionHeading";

const CATEGORY_LABELS = {
  language: "languages",
  frontend: "frontend",
  backend: "backend",
  tools: "tools & platforms",
};

const CATEGORY_ORDER = ["language", "frontend", "backend", "tools"];

export default function Skills() {
  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    label: CATEGORY_LABELS[cat],
    items: skills.filter((s) => s.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <section id="skills" className="py-24 sm:py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading path="~/skills" title="Tools I reach for" subtitle="cat skills.json" />

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10 mt-12">
          {grouped.map((group) => (
            <div key={group.cat}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-cyan mb-5">
                // {group.label}
              </h3>
              <div className="space-y-5">
                {group.items.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({ skill }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="font-mono text-sm text-text-bright">{skill.name}</span>
        <span className="font-mono text-xs text-text-dim">{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan to-amber transition-[width] duration-700"
          style={{ width: `${skill.level}%` }}
          role="progressbar"
          aria-valuenow={skill.level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${skill.name} proficiency`}
        />
      </div>
    </div>
  );
}
