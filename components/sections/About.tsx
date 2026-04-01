"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Palette, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code with modern best practices and patterns.",
  },
  {
    icon: Palette,
    title: "Design-Driven",
    description:
      "Creating intuitive interfaces with attention to detail and user experience.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and efficiency to deliver the best user experience.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="About Me"
          subtitle="A little about who I am and what I do"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a passionate full-stack developer based in Indonesia with a
                love for building modern web applications. I specialize in
                creating beautiful, performant, and accessible digital experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With experience spanning frontend and backend development, I
                enjoy tackling complex problems and turning ideas into reality.
                I&apos;m always eager to learn new technologies and push the
                boundaries of what&apos;s possible on the web.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you can find me exploring new tech,
                contributing to open source, or enjoying a good cup of coffee.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid gap-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl border border-border bg-card hover:bg-accent/50 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
