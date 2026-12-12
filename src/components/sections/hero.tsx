"use client";

import React from "react";
import { ArrowRight, FileText } from "lucide-react";
import { AnimatedNumber } from "@/components/shared/animated-number";
import { Container } from "@/components/shared/container";
import { TypewriterText } from "@/components/shared/typewriter-text";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { applications } from "@/content/portfolio";
import { industries, profile, skills } from "@/content/profile";

const rotatingTitles = [
  "Senior Mobile App Developer",
  "Flutter & Native Engineer",
  "Full-Stack Web & SaaS Builder",
  "Custom ERP & AI Integrator",
] as const;

const playStoreCount = applications.filter((app) => Boolean(app.googlePlay)).length;
const appStoreCount = applications.filter((app) => Boolean(app.ios)).length;

const heroMetrics = [
  { value: 4, suffix: "+", label: "Years Experience", detail: "Since Dec 2022" },
  { value: applications.length, suffix: "", label: "Catalog Apps", detail: "Android, iOS & Web" },
  { value: playStoreCount, suffix: "", label: "Play Store", detail: "Google Play Listings" },
  { value: appStoreCount, suffix: "", label: "App Store", detail: "Apple iOS Listings" },
  { value: industries.length, suffix: "", label: "Industry Domains", detail: "Sectors Shipped" },
  { value: skills.length, suffix: "", label: "Tech Pillars", detail: "Full-Cycle Stack" },
] as const;

export function Hero() {
  const handleCtaClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[540px] h-[300px] bg-primary/15 rounded-full blur-[140px] opacity-55 dark:opacity-35 pointer-events-none animate-float-slow" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-7">
          <div className="hero-stagger-1 inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-primary/25 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
            <span>{site.role}</span>
          </div>

          <div className="hero-stagger-2 min-h-[2.4rem] sm:min-h-[2.8rem] flex items-center justify-center">
            <TypewriterText
              words={rotatingTitles}
              typingSpeed={54}
              deletingSpeed={28}
              pauseMs={1750}
              className="text-lg sm:text-2xl font-mono font-semibold text-muted-foreground tracking-wide"
            />
          </div>

          <h1 className="hero-stagger-3 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.12]">
            Turning Product Ideas Into{" "}
            <span className="shimmer-text block sm:inline">
              Mobile Apps, Web &amp; Custom Software
            </span>
          </h1>

          <p className="hero-stagger-4 text-base sm:text-lg font-semibold text-foreground/90">
            {profile.introduction}
          </p>

          <p className="hero-stagger-4 text-base sm:text-lg text-muted-foreground/85 leading-relaxed max-w-2xl">
            {profile.summary}
          </p>

          <div className="hero-stagger-5 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto pt-3 flex-wrap">
            <Button
              href="#contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto glow-ring"
              onClick={(e) => handleCtaClick(e, "#contact")}
            >
              <span>Start a Project</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              href="#portfolio"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={(e) => handleCtaClick(e, "#portfolio")}
            >
              View Portfolio ({applications.length})
            </Button>
            <Button
              href="/resume"
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-muted-foreground hover:text-foreground"
            >
              <FileText className="mr-2 h-4 w-4 text-primary" />
              <span>View Résumé</span>
            </Button>
          </div>

          <div className="hero-stagger-6 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 pt-12 md:pt-16 border-t border-border/40 mt-10">
            {heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="group relative overflow-hidden card-lift rounded-xl border border-border/60 bg-card/50 backdrop-blur-xs p-4 text-left hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
              >
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="text-2xl sm:text-3xl font-bold text-foreground font-mono tracking-tight whitespace-nowrap group-hover:text-primary transition-colors">
                  <AnimatedNumber value={metric.value} suffix={metric.suffix} />
                </div>
                <div className="mt-1.5 text-[11px] text-foreground/90 font-semibold uppercase tracking-wider whitespace-nowrap">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground truncate">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
