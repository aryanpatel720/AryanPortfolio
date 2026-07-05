"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Check } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { aboutContent } from "@/content";

export function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200"
    >
      <Container>
        <SectionHeader
          badge={aboutContent.badge}
          title={aboutContent.title}
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-5 text-base sm:text-lg text-muted-foreground/80 leading-relaxed">
              {aboutContent.story.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Mission */}
            <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
              <div className="flex items-center space-x-2 text-primary font-semibold text-sm uppercase tracking-wider">
                <Target className="h-4 w-4" />
                <span>Mission</span>
              </div>
              <p className="text-sm sm:text-base text-foreground/80 leading-relaxed italic">
                &ldquo;{aboutContent.mission}&rdquo;
              </p>
            </div>

            {/* Quick Bio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border/30 pt-8">
              {aboutContent.quickBio.map((item) => (
                <div key={item.label} className="flex flex-col space-y-1">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                    {item.label}
                  </span>
                  <span className="text-sm text-foreground font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Core Values */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 space-y-4"
          >
            <h3 className="text-sm uppercase tracking-wider font-bold text-muted-foreground mb-6">
              Core Values
            </h3>
            {aboutContent.coreValues.map((value, idx) => (
              <Card
                key={value.title}
                className="group relative overflow-hidden bg-card/20 backdrop-blur-xs border-border/60 hover:border-primary/50 hover:bg-card/50 transition-all duration-300"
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
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
