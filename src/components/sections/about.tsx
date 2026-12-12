import React from "react";
import { Target, Check } from "lucide-react";
import { AnimatedNumber } from "@/components/shared/animated-number";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { TypewriterText } from "@/components/shared/typewriter-text";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/config/site";
import { applications } from "@/content/portfolio";
import { industries, profile } from "@/content/profile";

const principles = [
  {
    title: "End-to-End Ownership",
    description:
      "From UI architecture and API integration to device testing, Google Play / Apple App Store publishing, and web deployment.",
  },
  {
    title: "Cross-Platform & Native Depth",
    description:
      "Shipping production Flutter, Kotlin, Swift, React, and Next.js builds tailored to the actual product and user workflow.",
  },
  {
    title: "Real-Time & Multimedia Engineering",
    description:
      "Hands-on delivery with WebRTC, Agora, FFmpeg, and RTMP for audio/video calling, live streaming, and media workflows.",
  },
  {
    title: "Custom Business Operations",
    description:
      "Building practical ERPs, inventory dispatch trackers, and multi-role admin dashboards that match how teams work on the floor.",
  },
  {
    title: "Practical AI Integration",
    description:
      "Integrating OpenAI, Claude, and Gemini APIs for CV analysis, document processing, and structured data extraction.",
  },
] as const;

const quickBio = [
  { label: "Name", value: site.name },
  { label: "Location", value: site.location },
  { label: "Experience", value: "Since December 2022" },
  { label: "Catalog", value: `${applications.length} Applications` },
  { label: "Industries", value: `${industries.length} Sectors` },
  { label: "Languages", value: profile.languages.join(" · ") },
] as const;

export function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <Reveal>
          <SectionHeader
            badge="ABOUT ME"
            title="Engineering Mobile Apps & Custom Software That Fit Real Workflows"
            align="left"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-6 space-y-8">
            <div className="space-y-5 text-base sm:text-lg text-muted-foreground/85 leading-relaxed">
              <p>{profile.introduction}</p>
              <p>{profile.summary}</p>
              <p>
                Based in {site.location}, I work directly with founders, product managers, and engineering teams across full-time roles and remote freelance engagements.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-xl border border-primary/25 bg-primary/5 space-y-2">
              <div className="flex items-center space-x-2 text-primary font-semibold text-sm uppercase tracking-wider">
                <Target className="h-4 w-4" />
                <span>Focus</span>
              </div>
              <p className="text-sm sm:text-base text-foreground/85 leading-relaxed italic min-h-[3.2rem]">
                &ldquo;
                <TypewriterText
                  words={[
                    "Take every mobile app, web product, and custom business system cleanly from architecture through testing, store review, and production release.",
                  ]}
                  loop={false}
                  typingSpeed={20}
                  hideCursorOnDone
                />
                &rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border/40 pt-8">
              {quickBio.map((item) => (
                <div key={item.label} className="flex flex-col space-y-1">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    {item.label}
                  </span>
                  <span className="text-sm text-foreground font-medium">
                    {item.label === "Catalog" ? (
                      <>
                        <AnimatedNumber value={applications.length} /> Applications
                      </>
                    ) : item.label === "Industries" ? (
                      <>
                        <AnimatedNumber value={industries.length} /> Sectors
                      </>
                    ) : (
                      item.value
                    )}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 space-y-4">
            <h3 className="text-sm uppercase tracking-wider font-bold text-muted-foreground mb-4">
              How I Work
            </h3>
            {principles.map((value, idx) => (
              <Card
                key={value.title}
                className="group relative overflow-hidden bg-card/40 backdrop-blur-xs border-border/70 hover:border-primary/50 hover:bg-card/80 card-lift transition-all duration-300"
              >
                <div className="absolute top-0 left-0 h-full w-1 bg-transparent group-hover:bg-primary transition-colors duration-300" />
                <CardContent className="p-5 flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-bold">
                    0{idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors flex items-center space-x-2">
                      <Check className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                      <span>{value.title}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
