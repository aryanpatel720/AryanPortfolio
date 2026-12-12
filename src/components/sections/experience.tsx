import React from "react";
import { BriefcaseBusiness, GraduationCap, Calendar, Languages, MapPin } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { site } from "@/config/site";
import { education, experience, profile } from "@/content/profile";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 section-bg-muted relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="CAREER & EDUCATION"
            title="Professional Timeline & Academic Background"
            description="Full-time production experience since December 2022 alongside ongoing computer engineering studies."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 8 cols: Vertical Timeline with glowing nodes */}
          <div className="lg:col-span-8 relative pl-8 sm:pl-12 space-y-8">
            <div
              className="absolute left-3.5 sm:left-5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary via-primary/40 to-border/30"
              aria-hidden="true"
            />

            {experience.map((role, index) => (
              <Reveal key={role.employer} delay={index * 110}>
                <div className="relative">
                  <span
                    className={`absolute -left-8 sm:-left-12 top-6 flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold z-10 ${
                      role.current
                        ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                        : "border-primary/50 bg-card text-primary"
                    }`}
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  <Card className="group card-lift overflow-hidden bg-card/80 backdrop-blur-xs border-border/80 hover:border-primary/45 transition-all duration-300">
                    <CardContent className="p-6 md:p-8 space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/40 pb-4">
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-105 transition-transform">
                            <BriefcaseBusiness className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {role.title}
                            </h3>
                            <p className="text-sm font-semibold text-primary">{role.employer}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-secondary px-3 py-1 rounded-full border border-border/60">
                            <Calendar className="h-3 w-3 text-primary" />
                            {role.period} · Full-time
                          </span>
                          {role.current && <Badge variant="accent">Current Role</Badge>}
                        </div>
                      </div>

                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {role.summary}
                      </p>

                      <ul className="space-y-2.5 text-sm text-muted-foreground list-disc pl-5 marker:text-primary">
                        {role.details.map((detail) => (
                          <li key={detail} className="leading-relaxed">
                            {detail}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-3 border-t border-border/30">
                        {role.tools.map((tool) => (
                          <Badge key={tool} variant="secondary" className="font-mono text-[11px]">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right 4 cols: Sticky balanced Education + Base & Languages */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <Reveal delay={140}>
              <Card className="bg-card/80 backdrop-blur-xs border-border/80 hover:border-primary/45 transition-all duration-300">
                <CardContent className="p-6 md:p-7 space-y-5">
                  <div className="flex items-center gap-3 border-b border-border/40 pb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-foreground">Education</h3>
                  </div>

                  <ul className="space-y-5">
                    {education.map((item) => (
                      <li
                        key={item.title}
                        className="space-y-1.5 pb-5 border-b border-border/30 last:border-b-0 last:pb-0"
                      >
                        <h4 className="text-base font-semibold text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.school}</p>
                        <span className="inline-block text-xs font-mono text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                          {item.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={200}>
              <Card className="bg-card/80 backdrop-blur-xs border-border/80 hover:border-primary/45 transition-all duration-300">
                <CardContent className="p-6 md:p-7 space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-border/40 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-foreground">Base &amp; Languages</h3>
                        <p className="text-xs text-muted-foreground">{site.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <Languages className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <div className="flex flex-wrap gap-2">
                      {profile.languages.map((language) => (
                        <Badge key={language} variant="secondary" className="text-xs">
                          {language}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border/30 flex items-center gap-2 text-xs font-mono text-primary">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span>Open to remote &amp; freelance work</span>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
