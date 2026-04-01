"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/data";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey"
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <AnimatedSection
                  key={index}
                  direction="left"
                  delay={index * 0.15}
                >
                  <div className="relative flex gap-6 md:gap-8">
                    {/* Timeline dot */}
                    <div className="relative z-10 flex-shrink-0 w-8 md:w-16 flex justify-start">
                      <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                        <Briefcase className="h-4 w-4 text-primary-foreground" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <span className="text-sm text-primary font-medium">
                        {exp.period}
                      </span>
                      <h3 className="font-semibold text-lg mt-1">
                        {exp.role}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {exp.company}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
