"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { process as deliverySteps } from "@/content/profile";

const phaseMeta = [
  {
    phase: "DISCOVERY",
    deliverables: ["Platform Scope", "Workflow Mapping", "Architecture Plan"],
  },
  {
    phase: "ENGINEERING",
    deliverables: ["UI Implementation", "API & Data Integration", "Real-Time & AI Hooks"],
  },
  {
    phase: "VERIFICATION",
    deliverables: ["Device Layout Checks", "Flow Debugging", "Performance Tuning"],
  },
  {
    phase: "DEPLOYMENT",
    deliverables: ["Play Store & App Store Release", "Web Hosting", "Production Handover"],
  },
] as const;

export function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setProgress(1));
      return () => window.cancelAnimationFrame(id);
    }

    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const node = timelineRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.65;
      const total = Math.max(1, rect.height);
      const raw = (triggerY - rect.top) / total;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="process"
      className="py-20 md:py-28 section-bg-muted relative overflow-hidden transition-colors duration-200"
    >
      <Container className="relative">
        <Reveal>
          <SectionHeader
            badge="WORKFLOW"
            title="The Product Delivery Lifecycle"
            description="A structured engineering flow from initial scope through testing and app store or web release."
          />
        </Reveal>

        <div ref={timelineRef} className="relative max-w-4xl mx-auto mt-14 md:mt-20">
          {/* Desktop center spine: faint base track + live scroll-drawn teal beam */}
          <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-border/50 -translate-x-1/2 pointer-events-none hidden sm:block overflow-hidden rounded-full">
            <div
              className="w-full h-full origin-top bg-gradient-to-b from-primary via-teal-400 to-primary transition-transform duration-100 ease-out"
              style={{
                transform: `scaleY(${progress.toFixed(4)})`,
                boxShadow: "0 0 12px rgba(13, 148, 136, 0.7)",
              }}
            />
          </div>

          {/* Mobile left spine: faint base track + live scroll-drawn teal beam */}
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-border/50 -translate-x-1/2 pointer-events-none sm:hidden overflow-hidden rounded-full">
            <div
              className="w-full h-full origin-top bg-gradient-to-b from-primary via-teal-400 to-primary transition-transform duration-100 ease-out"
              style={{
                transform: `scaleY(${progress.toFixed(4)})`,
                boxShadow: "0 0 12px rgba(13, 148, 136, 0.7)",
              }}
            />
          </div>

          <div className="space-y-12 md:space-y-16">
            {deliverySteps.map((step, index) => {
              const isEven = index % 2 === 0;
              const meta = phaseMeta[index];
              const threshold = index / Math.max(1, deliverySteps.length - 0.35);
              const isReached = progress >= threshold;

              return (
                <Reveal key={step.title} delay={index * 80}>
                  <div className="relative flex flex-col sm:flex-row items-start">
                    {/* Milestone Node */}
                    <div
                      className={`absolute left-6 sm:left-1/2 top-6 -translate-x-1/2 flex items-center justify-center h-12 w-12 rounded-full border-2 font-mono font-bold z-10 transition-all duration-300 ${
                        isReached
                          ? "bg-primary border-teal-300/60 text-primary-foreground shadow-lg shadow-primary/35 scale-105"
                          : "bg-card border-border text-muted-foreground"
                      }`}
                    >
                      0{index + 1}
                    </div>

                    <div
                      className={`hidden sm:block sm:w-1/2 pr-12 ${
                        isEven ? "order-1" : "order-2 opacity-0"
                      }`}
                    />

                    <div
                      className={`w-full sm:w-1/2 pl-16 order-1 ${
                        isEven ? "sm:order-2 sm:pl-12" : "sm:order-1 sm:pr-12 sm:pl-0"
                      }`}
                    >
                      <Card
                        className={`bg-card/80 backdrop-blur-xs transition-all duration-300 ${
                          isReached
                            ? "border-primary/45 shadow-md shadow-primary/5"
                            : "border-border/75"
                        }`}
                      >
                        <CardContent
                          className={`p-5 sm:p-6 flex flex-col space-y-3 ${
                            !isEven ? "sm:text-right sm:items-end" : ""
                          }`}
                        >
                          <div>
                            <Badge variant="accent" className="mb-2">
                              {meta.phase}
                            </Badge>
                            <h3 className="text-xl md:text-2xl font-bold text-foreground">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm md:text-base text-muted-foreground/90 leading-relaxed">
                            {step.summary}
                          </p>

                          <div className={`flex flex-col pt-2 space-y-2 ${!isEven && "sm:items-end"}`}>
                            <span className="text-xs uppercase tracking-wider text-foreground font-bold">
                              Key Focus
                            </span>
                            <div className={`flex flex-wrap gap-2 ${!isEven && "sm:justify-end"}`}>
                              {meta.deliverables.map((item) => (
                                <div
                                  key={item}
                                  className="inline-flex items-center text-xs text-muted-foreground bg-secondary/80 border border-border/50 px-3 py-1.5 rounded-lg"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-primary mr-1.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
