"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data";
import { ExternalLink, Link2, Mail, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind? Let's work together!"
        />

        <AnimatedSection>
          <div className="max-w-2xl mx-auto">
            <div className="p-8 rounded-2xl border border-border bg-card">
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <a
                  href={`mailto:${siteConfig.social.email}`}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-accent transition-colors group"
                >
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-xs text-muted-foreground">
                      {siteConfig.social.email}
                    </p>
                  </div>
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-accent transition-colors group"
                >
                  <ExternalLink className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">GitHub</p>
                    <p className="text-xs text-muted-foreground">
                      @ardiansyahilham28
                    </p>
                  </div>
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-accent transition-colors group"
                >
                  <Link2 className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">LinkedIn</p>
                    <p className="text-xs text-muted-foreground">
                      /in/ardiansyahilham28
                    </p>
                  </div>
                </a>
                <a
                  href={siteConfig.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-accent transition-colors group"
                >
                  <Send className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Telegram</p>
                    <p className="text-xs text-muted-foreground">
                      @ilhamardiansyah
                    </p>
                  </div>
                </a>
              </div>

              <div className="text-center">
                <a
                  href={`mailto:${siteConfig.social.email}?subject=Let's%20Work%20Together`}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  Say Hello
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
