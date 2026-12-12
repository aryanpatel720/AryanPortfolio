import React from "react";
import { Smartphone, Globe, Warehouse, Radio, Check, Braces, Cpu, Database, Wrench, Layers } from "lucide-react";
import { AnimatedNumber } from "@/components/shared/animated-number";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { industries, services, skills } from "@/content/profile";

const serviceMeta = [
  {
    icon: Smartphone,
    technologies: ["Flutter", "Dart", "Kotlin", "Swift", "React Native", "Firebase"],
    deliverables: [
      "Android and iOS builds from architecture to store submission",
      "Offline/online storage, push notifications, and payments",
      "Responsive device layouts and performance optimization",
    ],
  },
  {
    icon: Globe,
    technologies: ["Next.js", "React.js", "Node.js", "Express.js", "REST APIs", "MongoDB"],
    deliverables: [
      "Public websites, authenticated web apps, and SaaS portals",
      "Structured backend REST endpoints and data models",
      "Hosting setup and production web deployment",
    ],
  },
  {
    icon: Warehouse,
    technologies: ["Flutter", "Next.js", "Firebase", "MySQL", "Supabase", "SQLite"],
    deliverables: [
      "Inventory, parcel dispatch, and sales workflow dashboards",
      "Multi-role staff, agent, and administrator access control",
      "Mobile + web admin portals synchronized in real time",
    ],
  },
  {
    icon: Radio,
    technologies: ["WebRTC", "Agora", "FFmpeg", "RTMP", "OpenAI", "Claude", "Gemini"],
    deliverables: [
      "Live audio/video calling and RTMP streaming integrations",
      "CV analysis, PDF generation, and document extraction with AI APIs",
      "Automated multimedia processing pipelines",
    ],
  },
] as const;

const skillMeta = [
  {
    icon: Smartphone,
    subtitle: "Cross-platform & native mobile UI, state management, and device APIs",
    span: "lg:col-span-4",
  },
  {
    icon: Braces,
    subtitle: "Modern web frontends, server routes, and backend REST services",
    span: "lg:col-span-4",
  },
  {
    icon: Cpu,
    subtitle: "Core computer engineering & memory-level programming foundations",
    span: "lg:col-span-4",
  },
  {
    icon: Database,
    subtitle: "Realtime cloud sync, NoSQL, relational databases, and local persistence",
    span: "lg:col-span-4",
  },
  {
    icon: Radio,
    subtitle: "Audio/video streaming pipelines and generative AI integrations",
    span: "lg:col-span-4",
  },
  {
    icon: Wrench,
    subtitle: "Version control, IDEs, store consoles, and production release workflows",
    span: "lg:col-span-4",
  },
] as const;

export function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="CAPABILITIES & STACK"
            title="Engineered Solutions Built for Real Scale"
            description="Practical services covering mobile screens, web platforms, business ERPs, real-time media, and generative AI."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const meta = serviceMeta[index];
            const Icon = meta.icon;
            return (
              <Reveal key={service.title} delay={index * 80} className="h-full">
                <Card className="group card-lift h-full flex flex-col justify-between overflow-hidden bg-card/85 backdrop-blur-xs border-border/80 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                  <div>
                    <CardHeader className="p-6 md:p-8 flex flex-row items-center space-x-4 border-b border-border/30">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary border border-border/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                        <Icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="p-6 md:p-8 space-y-6">
                      <p className="text-sm md:text-base text-muted-foreground/85 leading-relaxed">
                        {service.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {meta.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-border/30">
                        <h4 className="text-xs uppercase tracking-wider text-foreground font-bold mb-3">
                          Scope &amp; Deliverables
                        </h4>
                        <ul className="space-y-2">
                          {meta.deliverables.map((item) => (
                            <li key={item} className="flex items-start text-sm text-muted-foreground">
                              <span className="flex-shrink-0 mt-0.5 p-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary mr-2.5">
                                <Check className="h-3 w-3" />
                              </span>
                              <span className="leading-normal">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Technical Toolkit & Domains */}
        <div id="toolkit" className="mt-20 md:mt-24 space-y-10 scroll-mt-24">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/50 pb-6">
              <div className="space-y-2">
                <Badge variant="accent">TECHNICAL TOOLKIT</Badge>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Languages, Frameworks &amp; Release Stack
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground bg-secondary/70 border border-border/60 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
                <Layers className="h-3.5 w-3.5 text-primary" />
                <AnimatedNumber value={skills.length} /> Pillars · <AnimatedNumber value={industries.length} /> Industry Domains
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {skills.map(({ title, items }, idx) => {
              const meta = skillMeta[idx] ?? { icon: Wrench, subtitle: "", span: "lg:col-span-4" };
              const SkillIcon = meta.icon;
              return (
                <Reveal key={title} delay={idx * 70} className={`${meta.span} h-full`}>
                  <Card className="group card-lift relative overflow-hidden h-full bg-card/75 backdrop-blur-xs border-border/80 hover:border-primary/45 transition-all duration-300">
                    <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardContent className="p-6 sm:p-7 flex flex-col justify-between h-full space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:scale-105 group-hover:bg-primary/15 transition-all duration-300">
                              <SkillIcon className="h-5 w-5" />
                            </span>
                            <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                              {title}
                            </h4>
                          </div>
                          <span className="text-[11px] font-mono text-muted-foreground bg-secondary/80 border border-border/50 px-2.5 py-0.5 rounded-full">
                            <AnimatedNumber value={items.length} />
                          </span>
                        </div>
                        {meta.subtitle && (
                          <p className="text-xs sm:text-sm text-muted-foreground/85 leading-relaxed">
                            {meta.subtitle}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 pt-3 border-t border-border/30">
                        {items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-secondary/80 text-secondary-foreground border border-border/60 hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all duration-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <Card className="group relative overflow-hidden bg-card/70 backdrop-blur-xs border-border/80 hover:border-primary/40 transition-all duration-300">
              <CardContent className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <h4 className="text-sm font-mono uppercase tracking-wider text-primary font-semibold">
                      Industry &amp; Application Experience
                    </h4>
                  </div>
                  <Badge variant="secondary" className="font-mono text-xs self-start sm:self-auto">
                    <AnimatedNumber value={industries.length} /> Sectors Shipped
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  {industries.map((industry) => (
                    <span
                      key={industry}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-secondary/60 text-foreground/90 border border-border/70 hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
