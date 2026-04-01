"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, skillCategories } from "@/lib/data";

const categoryColors: Record<string, string> = {
  frontend: "bg-blue-500/10 text-blue-500 dark:text-blue-400 border-blue-500/20",
  backend: "bg-green-500/10 text-green-500 dark:text-green-400 border-green-500/20",
  tools: "bg-purple-500/10 text-purple-500 dark:text-purple-400 border-purple-500/20",
  other: "bg-orange-500/10 text-orange-500 dark:text-orange-400 border-orange-500/20",
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="Tools and technologies I work with"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => {
            const categorySkills = skills.filter(
              (s) => s.category === category.key
            );
            if (categorySkills.length === 0) return null;
            return (
              <AnimatedSection key={category.key} delay={0.1}>
                <div className="p-6 rounded-2xl border border-border bg-card">
                  <h3 className="font-semibold mb-4 text-lg">
                    {category.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-3 py-1.5 text-sm rounded-lg border transition-colors hover:scale-105 ${categoryColors[skill.category]}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
